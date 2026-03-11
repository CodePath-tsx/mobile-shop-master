import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useStore, genId, type ReturnRecord } from "@/lib/store";

const REASONS = ["تغيير رأي", "عيب في المنتج", "خطأ في الطلب", "أخرى"];
const CONDITIONS = ["حالة جيدة (يمكن إعادة بيعه)", "حالة متوسطة", "تالف"];
const METHODS = ["نقداً", "استبدال", "رصيد"];

const EMPTY: Omit<ReturnRecord, "id"> = {
  clientName: "", clientPhone: "", productName: "", quantity: 1,
  reason: REASONS[0], productCondition: CONDITIONS[0], refundAmount: 0,
  refundMethod: METHODS[0], notes: "", date: new Date().toISOString().split("T")[0]
};

export default function Returns() {
  const { returns, addReturn } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.clientName || !form.productName) return;
    addReturn({ ...form, id: genId() });
    setForm(EMPTY);
    setOpen(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">المرتجعات</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 ml-2" /> إرجاع جديد</Button></DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>تسجيل مرتجع</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div><label className="text-sm font-medium mb-1 block">اسم الزبون *</label><Input value={form.clientName} onChange={e => set("clientName", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">هاتف الزبون</label><Input value={form.clientPhone} onChange={e => set("clientPhone", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">المنتج *</label><Input value={form.productName} onChange={e => set("productName", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">الكمية</label><Input type="number" value={form.quantity} onChange={e => set("quantity", Number(e.target.value))} /></div>
              <div>
                <label className="text-sm font-medium mb-1 block">سبب الإرجاع</label>
                <select className="w-full h-10 rounded-lg border-0 shadow-input px-3 text-sm bg-background" value={form.reason} onChange={e => set("reason", e.target.value)}>
                  {REASONS.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">حالة المنتج</label>
                <select className="w-full h-10 rounded-lg border-0 shadow-input px-3 text-sm bg-background" value={form.productCondition} onChange={e => set("productCondition", e.target.value)}>
                  {CONDITIONS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div><label className="text-sm font-medium mb-1 block">مبلغ الاسترداد (DZ)</label><Input type="number" value={form.refundAmount} onChange={e => set("refundAmount", Number(e.target.value))} /></div>
              <div>
                <label className="text-sm font-medium mb-1 block">طريقة الاسترداد</label>
                <select className="w-full h-10 rounded-lg border-0 shadow-input px-3 text-sm bg-background" value={form.refundMethod} onChange={e => set("refundMethod", e.target.value)}>
                  {METHODS.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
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
            <th className="text-right p-3 font-medium">المنتج</th>
            <th className="text-right p-3 font-medium">السبب</th>
            <th className="text-right p-3 font-medium">المبلغ</th>
            <th className="text-right p-3 font-medium">التاريخ</th>
          </tr></thead>
          <tbody>
            {returns.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">لا توجد مرتجعات</td></tr>
            ) : returns.map(r => (
              <tr key={r.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                <td className="p-3 font-medium">{r.clientName}</td>
                <td className="p-3">{r.productName}</td>
                <td className="p-3">{r.reason}</td>
                <td className="p-3 tabular-nums">{r.refundAmount.toLocaleString()}</td>
                <td className="p-3 tabular-nums">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
