import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { exportAllData } from "@/lib/exportExcel";
import { toast } from "sonner";
import { Save, Download, Upload } from "lucide-react";

export default function Settings() {
  const store = useStore();
  const { shopInfo, updateShopInfo } = store;
  const [form, setForm] = useState({ ...shopInfo });

  const handleSave = () => {
    updateShopInfo(form);
    toast.success("تم حفظ معلومات المحل بنجاح");
  };

  const handleExport = () => {
    exportAllData(store);
    toast.success("تم تصدير البيانات إلى ملف Excel");
  };

  const handleBackup = () => {
    const data = localStorage.getItem("mobile_shop_data");
    if (!data) return;
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shop_backup_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("تم تنزيل النسخة الاحتياطية");
  };

  const handleRestore = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          JSON.parse(reader.result as string);
          localStorage.setItem("mobile_shop_data", reader.result as string);
          window.location.reload();
        } catch {
          toast.error("ملف غير صالح");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight mb-6">الإعدادات</h1>

      <div className="grid gap-6 max-w-lg">
        <div className="shadow-card rounded-xl bg-card p-6">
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

        <div className="shadow-card rounded-xl bg-card p-6">
          <h2 className="font-semibold mb-4">إدارة البيانات</h2>
          <div className="space-y-3">
            <Button variant="outline" onClick={handleExport} className="w-full">
              <Download className="w-4 h-4 ml-2" /> تصدير الكل إلى Excel
            </Button>
            <Button variant="outline" onClick={handleBackup} className="w-full">
              <Download className="w-4 h-4 ml-2" /> نسخة احتياطية (JSON)
            </Button>
            <Button variant="outline" onClick={handleRestore} className="w-full">
              <Upload className="w-4 h-4 ml-2" /> استعادة نسخة احتياطية
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
