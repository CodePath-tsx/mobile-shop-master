import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useStore, genId, type FlashService } from "@/lib/store";
import { Badge } from "@/components/ui/badge";

const SERVICES = ["فلاش", "فك شفرة", "تخطي حساب Google", "تحديث سوفتوير", "أخرى"];

const EMPTY: Omit<FlashService, "id"> = {
  clientName: "", clientPhone: "", deviceModel: "", imei: "",
  serviceType: SERVICES[0], cost: 0, status: "pending",
  date: new Date().toISOString().split("T")[0], notes: ""
};

export default function Flash() {
  const { flashServices, addFlashService } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.clientName) return;
    addFlashService({ ...form, id: genId() });
    setForm(EMPTY);
    setOpen(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">فلاش / ديكوداج</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 ml-2" /> خدمة جديدة</Button></DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>خدمة سوفتوير جديدة</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div><label className="text-sm font-medium mb-1 block">اسم الزبون *</label><Input value={form.clientName} onChange={e => set("clientName", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">هاتف الزبون</label><Input value={form.clientPhone} onChange={e => set("clientPhone", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">الموديل</label><Input value={form.deviceModel} onChange={e => set("deviceModel", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">IMEI</label><Input value={form.imei} onChange={e => set("imei", e.target.value)} /></div>
              <div>
                <label className="text-sm font-medium mb-1 block">نوع الخدمة</label>
                <select className="w-full h-10 rounded-lg border-0 shadow-input px-3 text-sm bg-background" value={form.serviceType} onChange={e => set("serviceType", e.target.value)}>
                  {SERVICES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div><label className="text-sm font-medium mb-1 block">التكلفة (DZ)</label><Input type="number" value={form.cost} onChange={e => set("cost", Number(e.target.value))} /></div>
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
            <th className="text-right p-3 font-medium">الموديل</th>
            <th className="text-right p-3 font-medium">IMEI</th>
            <th className="text-right p-3 font-medium">الخدمة</th>
            <th className="text-right p-3 font-medium">التكلفة</th>
            <th className="text-right p-3 font-medium">الحالة</th>
          </tr></thead>
          <tbody>
            {flashServices.length === 0 ? (
              <tr><td colSpan={6} className="p-6 text-center text-muted-foreground">لا توجد خدمات مسجلة</td></tr>
            ) : flashServices.map(f => (
              <tr key={f.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                <td className="p-3 font-medium">{f.clientName}</td>
                <td className="p-3">{f.deviceModel}</td>
                <td className="p-3 tabular-nums text-xs">{f.imei}</td>
                <td className="p-3">{f.serviceType}</td>
                <td className="p-3 tabular-nums">{f.cost.toLocaleString()}</td>
                <td className="p-3">
                  <Badge variant="outline" className={f.status === "completed" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                    {f.status === "completed" ? "مكتمل" : "قيد الانتظار"}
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
