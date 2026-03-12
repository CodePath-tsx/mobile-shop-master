import type { Sale, ShopInfo } from "./store";

export function printReceipt(sale: Sale, shopInfo: ShopInfo) {
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(`
    <html dir="rtl"><head><title>قسيمة بيع ${sale.id}</title>
    <style>
      @page { margin: 5mm; size: 80mm auto; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: 'Segoe UI', Tahoma, Arial, sans-serif;
        padding: 12px;
        max-width: 320px;
        margin: auto;
        font-size: 12px;
        color: #1a1a1a;
      }
      .header {
        text-align: center;
        padding-bottom: 12px;
        margin-bottom: 12px;
        border-bottom: 2px solid #000;
      }
      .header .shop-name {
        font-size: 20px;
        font-weight: 900;
        letter-spacing: 1px;
        margin-bottom: 6px;
        text-transform: uppercase;
      }
      .header .shop-detail {
        font-size: 11px;
        color: #444;
        line-height: 1.6;
      }
      .header .legal {
        font-size: 10px;
        color: #666;
        margin-top: 4px;
        border-top: 1px dashed #ccc;
        padding-top: 4px;
      }
      .meta {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        margin-bottom: 4px;
        color: #333;
      }
      .client-box {
        background: #f5f5f5;
        border-radius: 6px;
        padding: 8px 10px;
        margin: 8px 0;
        font-size: 12px;
      }
      .client-box strong { color: #000; }
      table {
        width: 100%;
        border-collapse: collapse;
        margin: 10px 0;
      }
      thead th {
        background: #1a1a1a;
        color: #fff;
        padding: 6px 4px;
        font-size: 11px;
        font-weight: 600;
        text-align: right;
      }
      tbody td {
        padding: 5px 4px;
        font-size: 11px;
        border-bottom: 1px solid #eee;
        text-align: right;
      }
      tbody tr:nth-child(even) { background: #fafafa; }
      .subtotal-row {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        padding: 3px 0;
        color: #555;
      }
      .total-box {
        background: #1a1a1a;
        color: #fff;
        text-align: center;
        padding: 10px;
        border-radius: 8px;
        margin: 10px 0;
        font-size: 18px;
        font-weight: 900;
        letter-spacing: 0.5px;
      }
      .total-box small {
        display: block;
        font-size: 10px;
        font-weight: 400;
        opacity: 0.7;
        margin-bottom: 2px;
      }
      .footer {
        text-align: center;
        margin-top: 14px;
        padding-top: 10px;
        border-top: 2px dashed #ccc;
      }
      .footer .thanks {
        font-size: 13px;
        font-weight: 700;
        margin-bottom: 4px;
      }
      .footer .sub {
        font-size: 9px;
        color: #999;
      }
      .barcode-area {
        text-align: center;
        margin: 8px 0;
        font-family: monospace;
        font-size: 11px;
        letter-spacing: 3px;
        color: #666;
      }
    </style></head><body>
    
    <div class="header">
      <div class="shop-name">${shopInfo.name || "محل الهواتف"}</div>
      ${shopInfo.address ? `<div class="shop-detail">📍 ${shopInfo.address}</div>` : ""}
      ${shopInfo.phone ? `<div class="shop-detail">📞 ${shopInfo.phone}</div>` : ""}
      ${(shopInfo.nrc || shopInfo.nif) ? `
        <div class="legal">
          ${shopInfo.nrc ? `سجل تجاري: ${shopInfo.nrc}` : ""}
          ${shopInfo.nrc && shopInfo.nif ? " | " : ""}
          ${shopInfo.nif ? `رقم جبائي: ${shopInfo.nif}` : ""}
        </div>
      ` : ""}
    </div>

    <div class="meta"><span>رقم: <strong>${sale.id}</strong></span><span>${sale.date}</span></div>
    <div class="meta"><span>الوقت: ${sale.time}</span></div>
    
    <div class="client-box">
      👤 الزبون: <strong>${sale.clientName}</strong>
    </div>

    <table>
      <thead><tr><th>#</th><th>المنتج</th><th>الكمية</th><th>السعر</th><th>المجموع</th></tr></thead>
      <tbody>${sale.items.map((i, idx) => `
        <tr>
          <td>${idx + 1}</td>
          <td>${i.productName}</td>
          <td style="text-align:center">${i.quantity}</td>
          <td>${i.price.toLocaleString()}</td>
          <td><strong>${(i.price * i.quantity).toLocaleString()}</strong></td>
        </tr>
      `).join("")}</tbody>
    </table>

    <div class="subtotal-row"><span>عدد المنتجات</span><span>${sale.items.reduce((s, i) => s + i.quantity, 0)}</span></div>

    <div class="total-box">
      <small>الإجمالي</small>
      ${sale.total.toLocaleString()} DZ
    </div>

    <div class="barcode-area">*** ${sale.id.toUpperCase()} ***</div>

    <div class="footer">
      <div class="thanks">شكراً لتعاملكم معنا ❤️</div>
      <div class="sub">نتمنى لكم يوماً سعيداً</div>
    </div>
    
    </body></html>
  `);
  w.document.close();
  setTimeout(() => w.print(), 300);
}

export function printInvoiceA4(sale: Sale, shopInfo: ShopInfo) {
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(`
    <html dir="rtl"><head><title>فاتورة ${sale.id}</title>
    <style>
      @page { margin: 15mm; size: A4; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: 'Segoe UI', Tahoma, Arial, sans-serif;
        padding: 40px;
        max-width: 800px;
        margin: auto;
        font-size: 13px;
        color: #1a1a1a;
      }
      .invoice-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding-bottom: 20px;
        border-bottom: 3px solid #1a1a1a;
        margin-bottom: 20px;
      }
      .shop-info .shop-name {
        font-size: 26px;
        font-weight: 900;
        margin-bottom: 8px;
      }
      .shop-info p { font-size: 12px; color: #555; line-height: 1.8; }
      .invoice-badge {
        background: #1a1a1a;
        color: #fff;
        padding: 12px 20px;
        border-radius: 8px;
        text-align: center;
      }
      .invoice-badge .label { font-size: 11px; opacity: 0.7; }
      .invoice-badge .num { font-size: 18px; font-weight: 900; }
      .info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
        margin-bottom: 24px;
      }
      .info-box {
        background: #f8f8f8;
        border-radius: 8px;
        padding: 14px;
      }
      .info-box .title { font-size: 11px; color: #888; margin-bottom: 6px; text-transform: uppercase; font-weight: 600; }
      .info-box .value { font-size: 14px; font-weight: 600; }
      table {
        width: 100%;
        border-collapse: collapse;
        margin: 20px 0;
      }
      thead th {
        background: #1a1a1a;
        color: #fff;
        padding: 10px 12px;
        font-size: 12px;
        font-weight: 600;
        text-align: right;
      }
      thead th:first-child { border-radius: 0 8px 8px 0; }
      thead th:last-child { border-radius: 8px 0 0 8px; }
      tbody td {
        padding: 10px 12px;
        font-size: 13px;
        border-bottom: 1px solid #eee;
        text-align: right;
      }
      tbody tr:hover { background: #f9f9f9; }
      .total-section {
        display: flex;
        justify-content: flex-end;
        margin-top: 16px;
      }
      .total-table { min-width: 250px; }
      .total-row {
        display: flex;
        justify-content: space-between;
        padding: 6px 0;
        font-size: 13px;
      }
      .total-row.grand {
        border-top: 2px solid #1a1a1a;
        margin-top: 8px;
        padding-top: 12px;
        font-size: 18px;
        font-weight: 900;
      }
      .footer-invoice {
        margin-top: 40px;
        padding-top: 16px;
        border-top: 1px solid #ddd;
        text-align: center;
        font-size: 11px;
        color: #999;
      }
    </style></head><body>
    
    <div class="invoice-header">
      <div class="shop-info">
        <div class="shop-name">${shopInfo.name || "فاتورة بيع"}</div>
        ${shopInfo.address ? `<p>📍 ${shopInfo.address}</p>` : ""}
        ${shopInfo.phone ? `<p>📞 ${shopInfo.phone}</p>` : ""}
        ${shopInfo.nrc ? `<p>سجل تجاري: ${shopInfo.nrc}</p>` : ""}
        ${shopInfo.nif ? `<p>رقم جبائي: ${shopInfo.nif}</p>` : ""}
      </div>
      <div class="invoice-badge">
        <div class="label">فاتورة رقم</div>
        <div class="num">${sale.id}</div>
      </div>
    </div>

    <div class="info-grid">
      <div class="info-box">
        <div class="title">الزبون</div>
        <div class="value">${sale.clientName}</div>
      </div>
      <div class="info-box">
        <div class="title">التاريخ والوقت</div>
        <div class="value">${sale.date} — ${sale.time}</div>
      </div>
    </div>

    <table>
      <thead><tr><th>#</th><th>المنتج</th><th>IMEI</th><th>الكمية</th><th>سعر الوحدة</th><th>المجموع</th></tr></thead>
      <tbody>${sale.items.map((i, idx) => `
        <tr>
          <td>${idx + 1}</td>
          <td><strong>${i.productName}</strong></td>
          <td style="font-family:monospace;font-size:11px">${i.imei || "—"}</td>
          <td style="text-align:center">${i.quantity}</td>
          <td>${i.price.toLocaleString()} DZ</td>
          <td><strong>${(i.price * i.quantity).toLocaleString()} DZ</strong></td>
        </tr>
      `).join("")}</tbody>
    </table>

    <div class="total-section">
      <div class="total-table">
        <div class="total-row"><span>عدد المنتجات</span><span>${sale.items.reduce((s, i) => s + i.quantity, 0)}</span></div>
        <div class="total-row grand"><span>الإجمالي</span><span>${sale.total.toLocaleString()} DZ</span></div>
      </div>
    </div>

    <div class="footer-invoice">
      شكراً لتعاملكم معنا — ${shopInfo.name || ""}
    </div>
    
    </body></html>
  `);
  w.document.close();
  setTimeout(() => w.print(), 300);
}
