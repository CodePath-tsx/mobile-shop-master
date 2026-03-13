import * as XLSX from "xlsx";
import type { Product, Sale, SparePart, Repair, FlashService, ReturnRecord } from "./store";

export function exportToExcel(data: any[], sheetName: string, fileName: string) {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, `${fileName}.xlsx`);
}

export function exportAllData(store: {
  products: any[];
  sales: any[];
  spareParts: any[];
  repairs: any[];
  flashServices: any[];
  returns: any[];
}) {
  const wb = XLSX.utils.book_new();
  
  if (store.products.length) {
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(store.products), "المنتجات");
  }
  if (store.sales.length) {
    const salesFlat = store.sales.map(s => ({
      id: s.id, clientName: s.clientName, total: s.total, date: s.date, time: s.time,
      items: s.items.map((i: any) => `${i.productName} x${i.quantity}`).join(", ")
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(salesFlat), "المبيعات");
  }
  if (store.spareParts.length) {
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(store.spareParts), "قطع الغيار");
  }
  if (store.repairs.length) {
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(store.repairs), "التصليحات");
  }
  if (store.flashServices.length) {
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(store.flashServices), "الفلاش");
  }
  if (store.returns.length) {
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(store.returns), "المرتجعات");
  }

  XLSX.writeFile(wb, `mobile_shop_backup_${new Date().toISOString().split("T")[0]}.xlsx`);
}

/** Create an empty Excel template with all sheets and headers */
export function createEmptyExcelTemplate() {
  const wb = XLSX.utils.book_new();

  const productHeaders: (keyof Product)[] = [
    "id", "name", "barcode", "brand", "type", "category",
    "purchasePrice", "salePrice", "wholesalePrice", "stock",
    "stockThreshold", "commission", "imei1", "imei2", "size"
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([productHeaders]), "المنتجات");

  const spareHeaders: (keyof SparePart)[] = [
    "id", "name", "reference", "brand", "supplier",
    "purchasePrice", "salePrice", "stock", "stockThreshold",
    "location", "entryDate", "compatibleModels", "notes"
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([spareHeaders]), "قطع الغيار");

  const repairHeaders: (keyof Repair)[] = [
    "id", "clientName", "clientPhone", "deviceType", "deviceModel",
    "imei", "issue", "status", "totalCost", "deposit", "remaining", "date", "notes"
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([repairHeaders]), "التصليحات");

  const flashHeaders: (keyof FlashService)[] = [
    "id", "clientName", "clientPhone", "deviceModel", "imei",
    "serviceType", "cost", "status", "date", "notes"
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([flashHeaders]), "الفلاش");

  const returnHeaders: (keyof ReturnRecord)[] = [
    "id", "clientName", "clientPhone", "productName", "quantity",
    "reason", "productCondition", "refundAmount", "refundMethod", "notes", "date"
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([returnHeaders]), "المرتجعات");

  const saleHeaders = ["id", "clientName", "total", "date", "time", "items"];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([saleHeaders]), "المبيعات");

  XLSX.writeFile(wb, "mobile_shop_database.xlsx");
}

/** Import data from an Excel file */
export function importFromExcel(file: File): Promise<{
  products: Product[];
  spareParts: SparePart[];
  repairs: Repair[];
  flashServices: FlashService[];
  returns: ReturnRecord[];
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const wb = XLSX.read(data, { type: "array" });

        const readSheet = <T>(name: string): T[] => {
          const sheet = wb.Sheets[name];
          if (!sheet) return [];
          const rows = XLSX.utils.sheet_to_json<T>(sheet);
          return rows.filter((row: any) => row.id); // only rows with an id
        };

        resolve({
          products: readSheet<Product>("المنتجات"),
          spareParts: readSheet<SparePart>("قطع الغيار"),
          repairs: readSheet<Repair>("التصليحات"),
          flashServices: readSheet<FlashService>("الفلاش"),
          returns: readSheet<ReturnRecord>("المرتجعات"),
        });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("فشل في قراءة الملف"));
    reader.readAsArrayBuffer(file);
  });
}
