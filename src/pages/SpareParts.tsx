import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useStore, genId, type SparePart } from "@/lib/store";

const EMPTY: Omit<SparePart, "id"> = {
  name: "", reference: "", brand: "", supplier: "", purchasePrice: 0, salePrice: 0,
  stock: 0, stockThreshold: 5, location: "", entryDate: new Date().toISOString().split("T")[0],
  compatibleModels: "", notes: ""
};

export default function SpareParts() {
  const { spareParts, addSparePart } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.name) return;
    addSparePart({ ...form, id: genId() });
    setForm(EMPTY);
    setOpen(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">قطع الغيار</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><Plus className="w-4 h-4 ml-2" /> إضافة قطعة</Button></DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader><DialogTitle>قطعة غيار جديدة</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div><label className="text-sm font-medium mb-1 block">الاسم *</label><Input value={form.name} onChange={e => set("name", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">المرجع</label><Input value={form.reference} onChange={e => set("reference", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">الماركة</label><Input value={form.brand} onChange={e => set("brand", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">المورد</label><Input value={form.supplier} onChange={e => set("supplier", e.target.value)} /></div>
              <div><label className="text-sm font-medium mb-1 block">سعر الشراء (DZ)</label><Input type="number" value={form.purchasePrice} onChange={e => set("purchasePrice", Number(e.target.value))} /></div>
              <div><label className="text-sm font-medium mb-1 block">سعر البيع (DZ)</label><Input type="number" value={form.salePrice} onChange={e => set("salePrice", Number(e.target.value))} /></div>
              <div><label className="text-sm font-medium mb-1 block">المخزون</label><Input type="number" value={form.stock} onChange={e => set("stock", Number(e.target.value))} /></div>
              <div><label className="text-sm font-medium mb-1 block">حد التنبيه</label><Input type="number" value={form.stockThreshold} onChange={e => set("stockThreshold", Number(e.target.value))} /></div>
              <div><label className="text-sm font-medium mb-1 block">الموقع</label><Input value={form.location} onChange={e => set("location", e.target.value)} placeholder="مثال: رف A3" /></div>
              <div><label className="text-sm font-medium mb-1 block">تاريخ الدخول</label><Input type="date" value={form.entryDate} onChange={e => set("entryDate", e.target.value)} /></div>
              <div className="col-span-2"><label className="text-sm font-medium mb-1 block">الموديلات المتوافقة</label><Input value={form.compatibleModels} onChange={e => set("compatibleModels", e.target.value)} placeholder="iPhone 12, iPhone 13, Samsung S21..." /></div>
              <div className="col-span-2"><label className="text-sm font-medium mb-1 block">ملاحظات</label><Input value={form.notes} onChange={e => set("notes", e.target.value)} /></div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
              <Button onClick={submit}>إضافة</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="shadow-card rounded-xl bg-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-muted-foreground border-b">
            <th className="text-right p-3 font-medium">القطعة</th>
            <th className="text-right p-3 font-medium">الماركة</th>
            <th className="text-right p-3 font-medium">سعر البيع</th>
            <th className="text-right p-3 font-medium">المخزون</th>
            <th className="text-right p-3 font-medium">الموديلات</th>
          </tr></thead>
          <tbody>
            {spareParts.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">لا توجد قطع غيار مسجلة</td></tr>
            ) : spareParts.map(sp => (
              <tr key={sp.id} className="border-t border-muted hover:bg-accent transition-colors duration-150">
                <td className="p-3 font-medium">{sp.name}</td>
                <td className="p-3">{sp.brand}</td>
                <td className="p-3 tabular-nums">{sp.salePrice.toLocaleString()}</td>
                <td className="p-3 tabular-nums">{sp.stock}</td>
                <td className="p-3 text-xs text-muted-foreground">{sp.compatibleModels}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
