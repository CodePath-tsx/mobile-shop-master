import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileSpreadsheet, Upload, Plus, CheckCircle2 } from "lucide-react";
import { createEmptyExcelTemplate, importFromExcel } from "@/lib/exportExcel";
import { toast } from "sonner";

interface FirstLaunchSetupProps {
  open: boolean;
  onComplete: (data?: any) => void;
}

export default function FirstLaunchSetup({ open, onComplete }: FirstLaunchSetupProps) {
  const [step, setStep] = useState<"choice" | "importing" | "done">("choice");
  const fileRef = useRef<HTMLInputElement>(null);

  const handleCreateNew = () => {
    createEmptyExcelTemplate();
    toast.success("تم إنشاء ملف Excel فارغ وتنزيله. احتفظ به كقاعدة بيانات.");
    setStep("done");
    setTimeout(() => onComplete(), 1500);
  };

  const handleImport = () => {
    fileRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.endsWith(".xlsx") && !file.name.endsWith(".xls")) {
      toast.error("يرجى اختيار ملف Excel (.xlsx)");
      return;
    }
    setStep("importing");
    try {
      const data = await importFromExcel(file);
      const totalRecords =
        data.products.length +
        data.spareParts.length +
        data.repairs.length +
        data.flashServices.length +
        data.returns.length;

      toast.success(`تم استيراد ${totalRecords} سجل بنجاح`);
      setStep("done");
      setTimeout(() => onComplete(data), 1500);
    } catch {
      toast.error("فشل في قراءة الملف. تأكد من أنه ملف Excel صحيح.");
      setStep("choice");
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md [&>button]:hidden" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-xl text-center">
            {step === "done" ? "✅ تم بنجاح" : "🗄️ مرحباً بك - إعداد قاعدة البيانات"}
          </DialogTitle>
          <DialogDescription className="text-center">
            {step === "choice" && "هل لديك ملف Excel سابق أم تريد إنشاء واحد جديد؟"}
            {step === "importing" && "جاري استيراد البيانات..."}
            {step === "done" && "التطبيق جاهز للاستخدام"}
          </DialogDescription>
        </DialogHeader>

        {step === "choice" && (
          <div className="grid gap-3 mt-4">
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2 border-2 hover:border-primary hover:bg-primary/5 transition-all"
              onClick={handleCreateNew}
            >
              <Plus className="w-8 h-8 text-primary" />
              <span className="font-semibold">إنشاء ملف Excel جديد</span>
              <span className="text-xs text-muted-foreground">
                سيتم تنزيل ملف فارغ جاهز بجميع الأوراق والأعمدة
              </span>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2 border-2 hover:border-primary hover:bg-primary/5 transition-all"
              onClick={handleImport}
            >
              <Upload className="w-8 h-8 text-primary" />
              <span className="font-semibold">استيراد ملف Excel موجود</span>
              <span className="text-xs text-muted-foreground">
                اختر ملف Excel سابق لاستيراد البيانات منه
              </span>
            </Button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">أو</span>
              </div>
            </div>

            <Button
              variant="ghost"
              className="text-muted-foreground"
              onClick={() => onComplete()}
            >
              <FileSpreadsheet className="w-4 h-4 ml-2" />
              تخطي والبدء بدون ملف
            </Button>
          </div>
        )}

        {step === "importing" && (
          <div className="flex flex-col items-center gap-3 py-6">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary" />
            <p className="text-sm text-muted-foreground">جاري قراءة الملف...</p>
          </div>
        )}

        {step === "done" && (
          <div className="flex flex-col items-center gap-3 py-6">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
            <p className="text-sm text-muted-foreground">سيتم فتح التطبيق الآن</p>
          </div>
        )}

        <input
          ref={fileRef}
          type="file"
          accept=".xlsx,.xls"
          className="hidden"
          onChange={handleFileChange}
        />
      </DialogContent>
    </Dialog>
  );
}
