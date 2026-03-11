import { useState, useRef, useEffect } from "react";
import { Search, Plus, Minus, Trash2, ShoppingCart, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore, CATEGORIES, genId, type SaleItem } from "@/lib/store";
import { toast } from "sonner";

function printReceipt(sale: { id: string; items: SaleItem[]; total: number; clientName: string; date: string; time: string }, shopInfo: { name: string; address: string; phone: string; nrc: string; nif: string }) {
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(`
    <html dir="rtl"><head><title>قسيمة بيع ${sale.id}</title>
    <style>
      body{font-family:Arial,sans-serif;padding:20px;max-width:320px;margin:auto;font-size:13px}
      .header{text-align:center;border-bottom:2px dashed #333;padding-bottom:10px;margin-bottom:10px}
      .header h1{font-size:16px;margin:0 0 4px}
      .header p{margin:2px 0;font-size:11px;color:#555}
      .info{margin-bottom:10px;font-size:12px}
      table{width:100%;border-collapse:collapse;margin:8px 0}
      th,td{padding:4px 2px;text-align:right;font-size:12px}
      th{border-bottom:1px solid #333}
      .total-row{border-top:2px dashed #333;font-size:15px;font-weight:bold;padding-top:8px;text-align:center;margin-top:8px}
      .footer{text-align:center;margin-top:12px;font-size:10px;color:#888;border-top:1px dashed #ccc;padding-top:8px}
    </style></head><body>
    <div class="header">
      <h1>${shopInfo.name || "محل الهواتف"}</h1>
      ${shopInfo.address ? `<p>${shopInfo.address}</p>` : ""}
      ${shopInfo.phone ? `<p>هاتف: ${shopInfo.phone}</p>` : ""}
      ${shopInfo.nrc ? `<p>سجل تجاري: ${shopInfo.nrc}</p>` : ""}
      ${shopInfo.nif ? `<p>رقم جبائي: ${shopInfo.nif}</p>` : ""}
    </div>
    <div class="info">
      <p>رقم القسيمة: ${sale.id}</p>
      <p>التاريخ: ${sale.date} | ${sale.time}</p>
      <p>الزبون: ${sale.clientName}</p>
    </div>
    <table>
      <thead><tr><th>المنتج</th><th>الكمية</th><th>السعر</th><th>المجموع</th></tr></thead>
      <tbody>${sale.items.map(i => `<tr><td>${i.productName}</td><td>${i.quantity}</td><td>${i.price.toLocaleString()}</td><td>${(i.price * i.quantity).toLocaleString()}</td></tr>`).join("")}</tbody>
    </table>
    <div class="total-row">الإجمالي: ${sale.total.toLocaleString()} DZ</div>
    <div class="footer">شكراً لتعاملكم معنا</div>
    </body></html>
  `);
  w.document.close();
  w.print();
}

export default function POS() {
  const { products, addSale, shopInfo } = useStore();
  const [category, setCategory] = useState("Tous");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [clientName, setClientName] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  // Auto-focus search for barcode scanner
  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  const filtered = products.filter(p => {
    const matchCat = category === "Tous" || p.category === category;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.barcode.includes(search);
    return matchCat && matchSearch && p.stock > 0;
  });

  // Auto-add product when barcode matches exactly one product
  useEffect(() => {
    if (!search) return;
    const exactMatch = products.find(p => p.barcode === search && p.stock > 0);
    if (exactMatch) {
      addToCart(exactMatch.id);
      setSearch("");
    }
  }, [search]);

  const addToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(i => i.productId === productId);
    if (existing) {
      if (existing.quantity >= product.stock) return;
      setCart(cart.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { productId, productName: product.name, quantity: 1, price: product.salePrice, imei: product.imei1 }]);
    }
  };

  const updateQty = (productId: string, delta: number) => {
    setCart(cart.map(i => {
      if (i.productId !== productId) return i;
      const newQty = i.quantity + delta;
      if (newQty <= 0) return i;
      return { ...i, quantity: newQty };
    }));
  };

  const removeFromCart = (productId: string) => setCart(cart.filter(i => i.productId !== productId));

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const checkout = () => {
    if (cart.length === 0) return;
    const now = new Date();
    const sale = {
      id: genId(),
      items: cart,
      total,
      clientName: clientName || "زبون",
      date: now.toISOString().split("T")[0],
      time: now.toTimeString().slice(0, 5),
    };
    addSale(sale);
    printReceipt(sale, shopInfo);
    setCart([]);
    setClientName("");
    toast.success("تمت عملية البيع بنجاح");
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-6">نقطة البيع</h1>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Products */}
        <div className="flex-1">
          <div className="relative mb-4 max-w-sm">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input ref={searchRef} className="pr-10" placeholder="بحث بالاسم أو مسح الباركود..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 ${
                  category === c ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map(p => (
              <button
                key={p.id}
                onClick={() => addToCart(p.id)}
                className="shadow-card rounded-xl p-3 bg-card text-right hover:bg-accent transition-colors duration-150 cursor-pointer"
              >
                <p className="font-medium text-sm truncate">{p.name}</p>
                <p className="text-primary font-semibold text-sm tabular-nums mt-1">{p.salePrice.toLocaleString()} DZ</p>
                <p className="text-xs text-muted-foreground">{p.brand}</p>
                <span className={`text-xs mt-1 inline-block tabular-nums ${p.stock <= p.stockThreshold ? "text-destructive" : "text-muted-foreground"}`}>
                  المخزون: {p.stock}
                </span>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full text-center py-8 text-muted-foreground">لا توجد منتجات</p>
            )}
          </div>
        </div>

        {/* Cart */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="shadow-card rounded-xl bg-card sticky top-6">
            <div className="p-4 border-b">
              <h2 className="font-semibold flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" /> السلة
              </h2>
            </div>
            <div className="p-4">
              <Input placeholder="اسم الزبون" value={clientName} onChange={e => setClientName(e.target.value)} className="mb-3" />

              {cart.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">السلة فارغة</p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {cart.map(item => (
                    <div key={item.productId} className="flex items-center gap-2 text-sm">
                      <div className="flex-1 min-w-0">
                        <p className="truncate font-medium">{item.productName}</p>
                        <p className="text-muted-foreground tabular-nums">{item.price.toLocaleString()} DZ</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQty(item.productId, -1)}>
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-6 text-center tabular-nums text-xs">{item.quantity}</span>
                        <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQty(item.productId, 1)}>
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeFromCart(item.productId)}>
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t mt-4 pt-4">
                <div className="flex justify-between font-semibold mb-4">
                  <span>الإجمالي</span>
                  <span className="tabular-nums">{total.toLocaleString()} DZ</span>
                </div>
                <Button className="w-full" onClick={checkout} disabled={cart.length === 0}>
                  <Printer className="w-4 h-4 ml-2" /> تأكيد البيع وطباعة القسيمة
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
