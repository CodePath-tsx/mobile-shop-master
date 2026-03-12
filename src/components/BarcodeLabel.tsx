import { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";
import type { Product } from "@/lib/store";

interface Props {
  product: Product;
  showPrice?: boolean;
}

export function BarcodeLabel({ product, showPrice = true }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (svgRef.current && product.barcode) {
      try {
        JsBarcode(svgRef.current, product.barcode, {
          format: "EAN13",
          width: 1.5,
          height: 40,
          displayValue: true,
          fontSize: 12,
          margin: 4,
        });
      } catch {
        // Fallback for non-EAN barcodes
        JsBarcode(svgRef.current, product.barcode, {
          format: "CODE128",
          width: 1.5,
          height: 40,
          displayValue: true,
          fontSize: 12,
          margin: 4,
        });
      }
    }
  }, [product.barcode]);

  return (
    <div className="text-center p-2 border border-border rounded-lg bg-white" style={{ width: 200 }}>
      <p className="text-xs font-bold text-black truncate mb-1">{product.name}</p>
      {product.barcode ? (
        <svg ref={svgRef} className="mx-auto" />
      ) : (
        <p className="text-xs text-muted-foreground py-4">لا يوجد باركود</p>
      )}
      {showPrice && (
        <p className="text-sm font-bold text-black mt-1">{product.salePrice.toLocaleString()} DZ</p>
      )}
    </div>
  );
}

export function printBarcodeLabels(products: Product[], shopName: string) {
  const w = window.open("", "_blank");
  if (!w) return;

  const labelsHtml = products.map(p => `
    <div class="label">
      <div class="shop">${shopName}</div>
      <div class="name">${p.name}</div>
      <svg id="bc-${p.id}"></svg>
      <div class="price">${p.salePrice.toLocaleString()} DZ</div>
    </div>
  `).join("");

  w.document.write(`
    <html><head><title>طباعة الباركود</title>
    <script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js"><\/script>
    <style>
      @page { margin: 5mm; }
      body { font-family: Arial, sans-serif; display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }
      .label {
        width: 48mm;
        padding: 3mm;
        border: 1px dashed #ccc;
        text-align: center;
        page-break-inside: avoid;
      }
      .shop { font-size: 7px; color: #888; }
      .name { font-size: 9px; font-weight: bold; margin: 2px 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
      .price { font-size: 11px; font-weight: 900; margin-top: 2px; }
      svg { max-width: 100%; height: 30px; }
    </style></head><body>
    ${labelsHtml}
    <script>
      ${products.map(p => {
        if (!p.barcode) return "";
        return `try { JsBarcode("#bc-${p.id}", "${p.barcode}", { format: "EAN13", width: 1.2, height: 28, displayValue: true, fontSize: 9, margin: 2 }); } catch(e) { try { JsBarcode("#bc-${p.id}", "${p.barcode}", { format: "CODE128", width: 1.2, height: 28, displayValue: true, fontSize: 9, margin: 2 }); } catch(e2) {} }`;
      }).join("\n")}
      setTimeout(() => window.print(), 500);
    <\/script>
    </body></html>
  `);
  w.document.close();
}
