import { useState } from "react";
import { useStore } from "@/lib/store";
import { AlertTriangle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Stock() {
  const { products, restockProduct } = useStore();
  const [restockId, setRestockId] = useState<string | null>(null);
  const [qty, setQty] = useState(0);

  const lowStock = products.filter(p => p.stock <= p.stockThreshold);

  const handleRestock = () => {
    if (restockId && qty > 0) {
      restockProduct(restockId, qty);
      setRestockId(null);
      setQty(0);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-6">مراقبة المخزون</h1>

      {lowStock.length > 0 && (
        <div className="bg-warning/10 border border-warning/20 rounded-xl p-4 mb-6 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-warning shrink-0" />
          <p className="text-sm"><span className="font-medium">{lowStock.length} منتج</span> تحت حد التنبيه</p>
        </div>
      )}

      <div className="shadow-card rounded-xl bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-muted-foreground border-b">
            <th className="text-right p-3 font-medium">المنتج</th>
            <th className="text-right p-3 font-medium">الماركة</th>
            <th className="text-right p-3 font-medium">المخزون</th>
            <th className="text-right p-3 font-medium">حد التنبيه</th>
            <th className="text-right p-3 font-medium">الحالة</th>
            <th className="text-right p-3 font-medium">إعادة تموين</th>
          </tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3">{p.brand}</td>
                <td className="p-3 tabular-nums">{p.stock}</td>
                <td className="p-3 tabular-nums">{p.stockThreshold}</td>
                <td className="p-3">
                  {p.stock <= p.stockThreshold ? (
                    <span className="text-destructive font-medium text-xs">منخفض</span>
                  ) : (
                    <span className="text-success text-xs">متوفر</span>
                  )}
                </td>
                <td className="p-3">
                  <Button variant="outline" size="sm" onClick={() => { setRestockId(p.id); setQty(0); }}>
                    <Plus className="w-3 h-3 ml-1" /> تموين
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!restockId} onOpenChange={(v) => { if (!v) setRestockId(null); }}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>إعادة تموين</DialogTitle></DialogHeader>
          <div className="mt-4">
            <label className="text-sm font-medium mb-1 block">الكمية المضافة</label>
            <Input type="number" value={qty} onChange={e => setQty(Number(e.target.value))} min={1} />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setRestockId(null)}>إلغاء</Button>
            <Button onClick={handleRestock}>تأكيد</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
