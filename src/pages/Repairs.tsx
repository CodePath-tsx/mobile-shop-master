import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useStore, genId, type Repair } from "@/lib/store";
import { Badge } from "@/components/ui/badge";

const EMPTY: Omit<Repair, "id" | "remaining"> = {
  clientName: "", clientPhone: "", deviceType: "", deviceModel: "", imei: "",
  issue: "", status: "pending", totalCost: 0, deposit: 0,
  date: new Date().toISOString().split("T")[0], notes: ""
};

const STATUS_MAP: Record<string, { label: string; className: string }> = {
  pending: { label: "قيد الانتظار", className: "bg-warning/10 text-warning border-warning/20" },
  in_progress: { label: "جاري التصليح", className: "bg-primary/10 text-primary border-primary/20" },
  completed: { label: "مكتمل", className: "bg-success/10 text-success border-success/20" },
};

export default function Repairs() {
  const { repairs, addRepair, updateRepair } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.clientName || !form.issue) return;
    addRepair({ ...form, id: genId(), remaining: form.totalCost - form.deposit });
    setForm(EMPTY);
    setOpen(false);
  };

  const toggleStatus = (r: Repair) => {
    const next = r.status === "pending" ? "in_progress" : r.status === "in_progress" ? "completed" : "pending";
    updateRepair({ ...r, status: next });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">التصليح</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 ml-2" /> تصليح جديد</Button></DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader><DialogTitle>استلام جهاز للتصليح</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div><label className="text-sm font-medium mb-1 block">اسم الزبون *</label><Input value={form.clientName} onChange={e => set("clientName", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">هاتف الزبون</label><Input value={form.clientPhone} onChange={e => set("clientPhone", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">نوع الجهاز</label><Input value={form.deviceType} onChange={e => set("deviceType", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">الموديل</label><Input value={form.deviceModel} onChange={e => set("deviceModel", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">IMEI</label><Input value={form.imei} onChange={e => set("imei", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">التكلفة (DZ)</label><Input type="number" value={form.totalCost} onChange={e => set("totalCost", Number(e.target.value))} /></div>
              <div><label className="text-sm font-medium mb-1 block">العربون (DZ)</label><Input type="number" value={form.deposit} onChange={e => set("deposit", Number(e.target.value))} /></div>
              <div>
                <label className="text-sm font-medium mb-1 block">المتبقي (DZ)</label>
                <Input disabled value={form.totalCost - form.deposit} className="bg-muted" />
              </div>
              <div className="col-span-2"><label className="text-sm font-medium mb-1 block">وصف العطل *</label><Input value={form.issue} onChange={e => set("issue", e.target.value)} /></div>
              <div className="col-span-2"><label className="text-sm font-medium mb-1 block">ملاحظات</label><Input value={form.notes} onChange={e => set("notes", e.target.value)} /></div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
              <Button onClick={submit}>حفظ</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="shadow-card rounded-xl bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-muted-foreground border-b">
            <th className="text-right p-3 font-medium">الزبون</th>
            <th className="text-right p-3 font-medium">الجهاز</th>
            <th className="text-right p-3 font-medium">العطل</th>
            <th className="text-right p-3 font-medium">التكلفة</th>
            <th className="text-right p-3 font-medium">العربون</th>
            <th className="text-right p-3 font-medium">المتبقي</th>
            <th className="text-right p-3 font-medium">الحالة</th>
          </tr></thead>
          <tbody>
            {repairs.length === 0 ? (
              <tr><td colSpan={7} className="p-6 text-center text-muted-foreground">لا توجد تصليحات</td></tr>
            ) : repairs.map(r => (
              <tr key={r.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                <td className="p-3 font-medium">{r.clientName}</td>
                <td className="p-3">{r.deviceModel}</td>
                <td className="p-3">{r.issue}</td>
                <td className="p-3 tabular-nums">{r.totalCost.toLocaleString()}</td>
                <td className="p-3 tabular-nums">{r.deposit.toLocaleString()}</td>
                <td className="p-3 tabular-nums font-medium">{r.remaining.toLocaleString()}</td>
                <td className="p-3">
                  <Badge
                    variant="outline"
                    className={`cursor-pointer ${STATUS_MAP[r.status].className}`}
                    onClick={() => toggleStatus(r)}
                  >
                    {STATUS_MAP[r.status].label}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
