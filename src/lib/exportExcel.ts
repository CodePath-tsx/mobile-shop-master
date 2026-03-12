import * as XLSX from "xlsx";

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
