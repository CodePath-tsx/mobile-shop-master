import { ShoppingCart, TrendingUp, Wrench, Package } from "lucide-react";
import { useStore } from "@/lib/store";

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) {
  return (
    <div className="shadow-card rounded-xl p-4 bg-card">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-semibold tabular-nums tracking-tight">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { sales, products, repairs } = useStore();
  const today = new Date().toISOString().split("T")[0];
  const todaySales = sales.filter(s => s.date === today);
  const todayRevenue = todaySales.reduce((sum, s) => sum + s.total, 0);
  const pendingRepairs = repairs.filter(r => r.status !== "completed").length;

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-6">لوحة القيادة</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={ShoppingCart} label="مبيعات اليوم" value={String(todaySales.length)} color="bg-primary/10 text-primary" />
        <StatCard icon={TrendingUp} label="إيرادات اليوم" value={`${todayRevenue.toLocaleString()} DZ`} color="bg-success/10 text-success" />
        <StatCard icon={Package} label="إجمالي المنتجات" value={String(products.length)} color="bg-warning/10 text-warning" />
        <StatCard icon={Wrench} label="تصليحات قيد الانتظار" value={String(pendingRepairs)} color="bg-destructive/10 text-destructive" />
      </div>

      <div className="shadow-card rounded-xl bg-card">
        <div className="p-4 border-b">
          <h2 className="font-semibold">مبيعات اليوم</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted-foreground">
                <th className="text-right p-3 font-medium">رقم الطلب</th>
                <th className="text-right p-3 font-medium">الزبون</th>
                <th className="text-right p-3 font-medium">المبلغ (DZ)</th>
                <th className="text-right p-3 font-medium">الوقت</th>
              </tr>
            </thead>
            <tbody>
              {todaySales.length === 0 ? (
                <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">لا توجد مبيعات اليوم</td></tr>
              ) : (
                todaySales.map(sale => (
                  <tr key={sale.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                    <td className="p-3 tabular-nums">{sale.id}</td>
                    <td className="p-3">{sale.clientName}</td>
                    <td className="p-3 tabular-nums">{sale.total.toLocaleString()}</td>
                    <td className="p-3 tabular-nums">{sale.time}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
