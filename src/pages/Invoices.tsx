import { useStore } from "@/lib/store";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Invoices() {
  const { sales, shopInfo } = useStore();

  const printInvoice = (saleId: string) => {
    const sale = sales.find(s => s.id === saleId);
    if (!sale) return;
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`
      <html dir="rtl"><head><title>فاتورة ${sale.id}</title>
      <style>body{font-family:Arial;padding:40px;max-width:600px;margin:auto}
      .header{text-align:center;margin-bottom:20px}
      .header h1{margin:0 0 4px;font-size:20px}
      .header p{margin:2px 0;font-size:12px;color:#555}
      table{width:100%;border-collapse:collapse;margin:20px 0}
      th,td{border:1px solid #ddd;padding:8px;text-align:right}
      th{background:#f5f5f5}.total{font-size:1.2em;font-weight:bold;text-align:left}
      </style></head><body>
      <div class="header">
        <h1>${shopInfo.name || "فاتورة بيع"}</h1>
        ${shopInfo.address ? `<p>${shopInfo.address}</p>` : ""}
        ${shopInfo.phone ? `<p>هاتف: ${shopInfo.phone}</p>` : ""}
        ${shopInfo.nrc ? `<p>سجل تجاري: ${shopInfo.nrc}</p>` : ""}
        ${shopInfo.nif ? `<p>رقم جبائي: ${shopInfo.nif}</p>` : ""}
      </div>
      <p>رقم: ${sale.id} | التاريخ: ${sale.date} | الزبون: ${sale.clientName}</p>
      <table><thead><tr><th>المنتج</th><th>الكمية</th><th>السعر</th><th>المجموع</th></tr></thead>
      <tbody>${sale.items.map(i => `<tr><td>${i.productName}</td><td>${i.quantity}</td><td>${i.price.toLocaleString()}</td><td>${(i.price * i.quantity).toLocaleString()}</td></tr>`).join("")}</tbody></table>
      <p class="total">الإجمالي: ${sale.total.toLocaleString()} DZ</p>
      </body></html>
    `);
    w.document.close();
    w.print();
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-6">الفواتير</h1>
      <div className="shadow-card rounded-xl bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-muted-foreground border-b">
            <th className="text-right p-3 font-medium">رقم الفاتورة</th>
            <th className="text-right p-3 font-medium">الزبون</th>
            <th className="text-right p-3 font-medium">المبلغ (DZ)</th>
            <th className="text-right p-3 font-medium">التاريخ</th>
            <th className="text-right p-3 font-medium">طباعة</th>
          </tr></thead>
          <tbody>
            {sales.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">لا توجد فواتير</td></tr>
            ) : sales.map(s => (
              <tr key={s.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                <td className="p-3 tabular-nums">{s.id}</td>
                <td className="p-3">{s.clientName}</td>
                <td className="p-3 tabular-nums font-medium">{s.total.toLocaleString()}</td>
                <td className="p-3 tabular-nums">{s.date}</td>
                <td className="p-3">
                  <Button variant="ghost" size="sm" onClick={() => printInvoice(s.id)}>
                    <FileText className="w-4 h-4 ml-1" /> طباعة
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
