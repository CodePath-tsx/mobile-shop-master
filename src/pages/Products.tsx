import { useState } from "react";
import { Plus, Search, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useStore, genId, type Product } from "@/lib/store";

const EMPTY_PRODUCT: Omit<Product, "id"> = {
  name: "", barcode: "", brand: "", type: "Phone", category: "Phones",
  purchasePrice: 0, salePrice: 0, wholesalePrice: 0, stock: 0,
  stockThreshold: 5, commission: 0, imei1: "", imei2: "", size: ""
};

export default function Products() {
  const { products, addProduct, deleteProduct, updateProduct } = useStore();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.barcode.includes(search) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = () => {
    if (!form.name) return;
    if (editing) {
      updateProduct({ ...form, id: editing.id });
    } else {
      addProduct({ ...form, id: genId() });
    }
    setForm(EMPTY_PRODUCT);
    setEditing(null);
    setOpen(false);
  };

  const handleEdit = (p: Product) => {
    setEditing(p);
    setForm(p);
    setOpen(true);
  };

  const set = (key: string, val: any) => setForm(f => ({ ...f, [key]: val }));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">المنتجات</h1>
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) { setEditing(null); setForm(EMPTY_PRODUCT); } }}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 ml-2" /> إضافة منتج</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editing ? "تعديل المنتج" : "إضافة منتج جديد"}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="col-span-1">
                <label className="text-sm font-medium mb-1 block">اسم المنتج *</label>
                <Input value={form.name} onChange={e => set("name", e.target.value)} placeholder="iPhone 11" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">الباركود</label>
                <Input value={form.barcode} onChange={e => set("barcode", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">الماركة</label>
                <Input value={form.brand} onChange={e => set("brand", e.target.value)} placeholder="Apple" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">النوع</label>
                <Input value={form.type} onChange={e => set("type", e.target.value)} placeholder="Phone" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">سعر الشراء (DZ)</label>
                <Input type="number" value={form.purchasePrice} onChange={e => set("purchasePrice", Number(e.target.value))} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">سعر البيع (DZ)</label>
                <Input type="number" value={form.salePrice} onChange={e => set("salePrice", Number(e.target.value))} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">سعر الجملة (DZ)</label>
                <Input type="number" value={form.wholesalePrice} onChange={e => set("wholesalePrice", Number(e.target.value))} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">الكمية</label>
                <Input type="number" value={form.stock} onChange={e => set("stock", Number(e.target.value))} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">حد التنبيه</label>
                <Input type="number" value={form.stockThreshold} onChange={e => set("stockThreshold", Number(e.target.value))} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">العمولة %</label>
                <Input type="number" value={form.commission} onChange={e => set("commission", Number(e.target.value))} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">IMEI 1</label>
                <Input value={form.imei1} onChange={e => set("imei1", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">IMEI 2</label>
                <Input value={form.imei2} onChange={e => set("imei2", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">الفئة</label>
                <Input value={form.category} onChange={e => set("category", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">الحجم</label>
                <Input value={form.size} onChange={e => set("size", e.target.value)} />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => { setOpen(false); setEditing(null); setForm(EMPTY_PRODUCT); }}>إلغاء</Button>
              <Button onClick={handleSubmit}>{editing ? "حفظ التعديل" : "إضافة"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-4 max-w-sm">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input className="pr-10" placeholder="بحث بالاسم، الباركود أو الماركة..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="shadow-card rounded-xl bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-muted-foreground border-b">
              <th className="text-right p-3 font-medium">المنتج</th>
              <th className="text-right p-3 font-medium">الماركة</th>
              <th className="text-right p-3 font-medium">سعر الشراء</th>
              <th className="text-right p-3 font-medium">سعر البيع</th>
              <th className="text-right p-3 font-medium">المخزون</th>
              <th className="text-right p-3 font-medium">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3">{p.brand}</td>
                <td className="p-3 tabular-nums">{p.purchasePrice.toLocaleString()}</td>
                <td className="p-3 tabular-nums">{p.salePrice.toLocaleString()}</td>
                <td className="p-3">
                  <span className={`tabular-nums ${p.stock <= p.stockThreshold ? "text-destructive font-medium" : ""}`}>
                    {p.stock}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(p)}>
                      <Edit className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteProduct(p.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
