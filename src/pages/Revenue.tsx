import { useStore } from "@/lib/store";

export default function Revenue() {
  const { sales } = useStore();
  const totalRevenue = sales.reduce((s, sale) => s + sale.total, 0);

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-6">المداخيل</h1>
      
      <div className="shadow-card rounded-xl p-4 bg-card mb-6 inline-block">
        <p className="text-sm text-muted-foreground">إجمالي الإيرادات</p>
        <p className="text-3xl font-semibold tabular-nums">{totalRevenue.toLocaleString()} DZ</p>
      </div>

      <div className="shadow-card rounded-xl bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-muted-foreground border-b">
              <th className="text-right p-3 font-medium">رقم العملية</th>
              <th className="text-right p-3 font-medium">الزبون</th>
              <th className="text-right p-3 font-medium">المبلغ (DZ)</th>
              <th className="text-right p-3 font-medium">التاريخ</th>
              <th className="text-right p-3 font-medium">الوقت</th>
            </tr>
          </thead>
          <tbody>
            {sales.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">لا توجد عمليات بيع</td></tr>
            ) : (
              sales.map(s => (
                <tr key={s.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                  <td className="p-3 tabular-nums">{s.id}</td>
                  <td className="p-3">{s.clientName}</td>
                  <td className="p-3 tabular-nums font-medium">{s.total.toLocaleString()}</td>
                  <td className="p-3 tabular-nums">{s.date}</td>
                  <td className="p-3 tabular-nums">{s.time}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
