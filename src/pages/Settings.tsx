import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { toast } from "sonner";
import { Save } from "lucide-react";

export default function Settings() {
  const { shopInfo, updateShopInfo } = useStore();
  const [form, setForm] = useState({ ...shopInfo });

  const handleSave = () => {
    updateShopInfo(form);
    toast.success("تم حفظ معلومات المحل بنجاح");
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-6">الإعدادات</h1>

      <div className="shadow-card rounded-xl bg-card p-6 max-w-lg">
        <h2 className="font-semibold mb-4">معلومات المحل (تظهر في الفاتورة)</h2>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">اسم المحل</label>
            <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="مثال: محل الهواتف" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">العنوان</label>
            <Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="مثال: شارع الاستقلال، وهران" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">رقم الهاتف</label>
            <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="مثال: 0555 123 456" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">السجل التجاري (NRC)</label>
            <Input value={form.nrc} onChange={e => setForm({ ...form, nrc: e.target.value })} placeholder="اختياري" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">الرقم الجبائي (NIF)</label>
            <Input value={form.nif} onChange={e => setForm({ ...form, nif: e.target.value })} placeholder="اختياري" />
          </div>
          <Button onClick={handleSave} className="w-full">
            <Save className="w-4 h-4 ml-2" /> حفظ المعلومات
          </Button>
        </div>
      </div>
    </div>
  );
}
