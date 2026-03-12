import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { exportAllData } from "@/lib/exportExcel";
import { toast } from "sonner";
import { Save, Download, Upload, ImagePlus, X } from "lucide-react";

export default function Settings() {
  const store = useStore();
  const { shopInfo, updateShopInfo } = store;
  const [form, setForm] = useState({ ...shopInfo });
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    updateShopInfo(form);
    toast.success("تم حفظ معلومات المحل بنجاح");
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 512 * 1024) {
      toast.error("حجم الصورة كبير جداً (أقصى 512KB)");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm({ ...form, logo: reader.result as string });
    reader.readAsDataURL(file);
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
            {/* Logo */}
            <div>
              <label className="text-sm font-medium mb-2 block">شعار المحل</label>
              <div className="flex items-center gap-4">
                {form.logo ? (
                  <div className="relative">
                    <img src={form.logo} alt="شعار" className="w-20 h-20 rounded-lg object-contain border border-border" />
                    <button
                      onClick={() => setForm({ ...form, logo: "" })}
                      className="absolute -top-2 -left-2 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="w-20 h-20 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    <ImagePlus className="w-6 h-6" />
                    <span className="text-[10px] mt-1">إضافة</span>
                  </button>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                {form.logo && (
                  <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>تغيير</Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">يظهر في فاتورة A4 فقط (أقصى 512KB)</p>
            </div>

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
              <label className="text-sm font-medium mb-1 block">البريد الإلكتروني</label>
              <Input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="مثال: shop@example.com" type="email" />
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
