import { useStore } from "@/lib/store";
import { FileText, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { printReceipt, printInvoiceA4 } from "@/lib/printReceipt";

export default function Invoices() {
  const { sales, shopInfo } = useStore();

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
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => printReceipt(s, shopInfo)}>
                      <Printer className="w-4 h-4 ml-1" /> قسيمة
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => printInvoiceA4(s, shopInfo)}>
                      <FileText className="w-4 h-4 ml-1" /> فاتورة A4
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
