import { Advertisement } from "../drizzle/schema";

/**
 * تولید HTML قبض حق‌الدرج آگهی
 */
export function generateReceiptHTML(advertisement: Advertisement, printDates: Array<{ printDate: string }>): string {
  const logoPath = "/logo.png";
  const printDatesStr = printDates.map((d) => d.printDate).join("، ");

  return `
    <!DOCTYPE html>
    <html lang="fa" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>قبض حق‌الدرج آگهی</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Tahoma', 'Arial', sans-serif;
          background-color: #f5f5f5;
          padding: 20px;
        }
        
        .receipt-container {
          width: 148mm;
          height: 210mm;
          background-color: white;
          margin: 0 auto;
          padding: 15mm;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
          page-break-after: always;
        }
        
        .header {
          text-align: center;
          margin-bottom: 20px;
          border-bottom: 2px solid #333;
          padding-bottom: 10px;
        }
        
        .header img {
          max-width: 80px;
          height: auto;
          margin-bottom: 10px;
        }
        
        .header h1 {
          font-size: 24px;
          font-weight: bold;
          color: #000;
          margin-bottom: 5px;
        }
        
        .header p {
          font-size: 12px;
          color: #666;
        }
        
        .receipt-number {
          text-align: center;
          margin-bottom: 15px;
          font-size: 14px;
        }
        
        .receipt-number .number {
          color: #d32f2f;
          font-weight: bold;
          font-size: 18px;
          font-family: 'Courier New', monospace;
        }
        
        .receipt-number .date {
          font-size: 12px;
          color: #666;
          margin-top: 5px;
        }
        
        .content {
          margin-bottom: 15px;
          font-size: 13px;
          line-height: 1.8;
        }
        
        .content-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          padding: 8px 0;
          border-bottom: 1px solid #eee;
        }
        
        .content-row label {
          font-weight: bold;
          width: 40%;
          text-align: right;
        }
        
        .content-row value {
          width: 55%;
          text-align: right;
        }
        
        .amount-box {
          background-color: #f9f9f9;
          border: 2px solid #333;
          padding: 10px;
          margin: 15px 0;
          text-align: center;
        }
        
        .amount-box .label {
          font-size: 12px;
          color: #666;
          margin-bottom: 5px;
        }
        
        .amount-box .amount {
          font-size: 18px;
          font-weight: bold;
          color: #000;
        }
        
        .signature-section {
          margin-top: 20px;
          padding-top: 15px;
          border-top: 2px solid #333;
        }
        
        .signature-row {
          display: flex;
          justify-content: space-around;
          margin-top: 30px;
          text-align: center;
          font-size: 11px;
        }
        
        .signature-item {
          width: 30%;
        }
        
        .signature-line {
          border-top: 1px solid #333;
          margin-top: 20px;
          padding-top: 5px;
          min-height: 30px;
        }
        
        .footer {
          text-align: center;
          font-size: 10px;
          color: #999;
          margin-top: 15px;
          padding-top: 10px;
          border-top: 1px solid #ddd;
        }
        
        @media print {
          body {
            padding: 0;
            background-color: white;
          }
          
          .receipt-container {
            box-shadow: none;
            margin: 0;
          }
        }
      </style>
    </head>
    <body>
      <div class="receipt-container">
        <div class="header">
          <img src="${logoPath}" alt="روزنامه خبر جنوب">
          <h1>قبض حق‌الدرج آگهی</h1>
          <p>روزنامه خبر جنوب</p>
        </div>
        
        <div class="receipt-number">
          <div class="number">شماره قبض: ${advertisement.receiptNumber}</div>
          <div class="date">تاریخ: ${advertisement.issueDate}</div>
        </div>
        
        <div class="content">
          <div class="content-row">
            <label>نام صاحب اگهی:</label>
            <value>${advertisement.advertiserName}</value>
          </div>
          
          <div class="content-row">
            <label>موضوع اگهی:</label>
            <value>${advertisement.subject}</value>
          </div>
          
          <div class="content-row">
            <label>تعداد نوبت:</label>
            <value>${advertisement.numberOfTimes}</value>
          </div>
          
          <div class="content-row">
            <label>تاریخ‌های چاپ:</label>
            <value>${printDatesStr}</value>
          </div>
          
          ${advertisement.orderNumber ? `
          <div class="content-row">
            <label>شماره دستور:</label>
            <value>${advertisement.orderNumber}</value>
          </div>
          ` : ''}
          
          <div class="content-row">
            <label>نحوه وصول:</label>
            <value>${advertisement.paymentMethod}</value>
          </div>
        </div>
        
        <div class="amount-box">
          <div class="label">مبلغ قابل پرداخت</div>
          <div class="amount">${advertisement.amountInNumbers.toLocaleString('fa-IR')} ریال</div>
          <div style="font-size: 11px; color: #666; margin-top: 5px;">
            ${advertisement.amountInWords}
          </div>
        </div>
        
        <div class="signature-section">
          <div class="signature-row">
            <div class="signature-item">
              <div>امضای دریافت‌کننده</div>
              <div class="signature-line"></div>
            </div>
            <div class="signature-item">
              <div>امضای صادرکننده</div>
              <div class="signature-line"></div>
            </div>
            <div class="signature-item">
              <div>مهر و امضای مدیر</div>
              <div class="signature-line"></div>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p>این قبض نمایانگر حق‌الدرج آگهی در روزنامه خبر جنوب است.</p>
          <p>تاریخ صدور: ${new Date().toLocaleDateString('fa-IR')}</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * تولید HTML گزارش حسابداری
 */
export function generateReportHTML(
  reportType: string,
  reportDate: string,
  totalAmount: number,
  advertisementCount: number,
  advertisements: Array<{
    receiptNumber: string;
    advertiserName: string;
    subject: string;
    amountInNumbers: number;
    issueDate: string;
  }>
): string {
  const reportTypeLabel = {
    daily: "روزانه",
    monthly: "ماهانه",
    yearly: "سالانه",
  }[reportType] || reportType;

  return `
    <!DOCTYPE html>
    <html lang="fa" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>گزارش حسابداری</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Tahoma', 'Arial', sans-serif;
          background-color: #f5f5f5;
          padding: 20px;
        }
        
        .report-container {
          background-color: white;
          margin: 0 auto;
          padding: 30px;
          max-width: 900px;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 3px solid #333;
          padding-bottom: 15px;
        }
        
        .header h1 {
          font-size: 28px;
          font-weight: bold;
          color: #000;
          margin-bottom: 10px;
        }
        
        .header p {
          font-size: 14px;
          color: #666;
        }
        
        .report-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
          padding: 15px;
          background-color: #f9f9f9;
          border-radius: 5px;
        }
        
        .info-item {
          text-align: right;
        }
        
        .info-item label {
          font-weight: bold;
          color: #333;
          display: block;
          margin-bottom: 5px;
        }
        
        .info-item value {
          color: #666;
          font-size: 14px;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
        }
        
        table thead {
          background-color: #333;
          color: white;
        }
        
        table th {
          padding: 12px;
          text-align: right;
          font-weight: bold;
          border: 1px solid #ddd;
        }
        
        table td {
          padding: 10px 12px;
          border: 1px solid #ddd;
          text-align: right;
        }
        
        table tbody tr:nth-child(even) {
          background-color: #f9f9f9;
        }
        
        table tbody tr:hover {
          background-color: #f0f0f0;
        }
        
        .summary {
          background-color: #f0f0f0;
          padding: 15px;
          border-radius: 5px;
          margin-top: 20px;
        }
        
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          padding: 8px 0;
          border-bottom: 1px solid #ddd;
        }
        
        .summary-row label {
          font-weight: bold;
        }
        
        .summary-row value {
          font-weight: bold;
          color: #333;
        }
        
        .footer {
          text-align: center;
          font-size: 12px;
          color: #999;
          margin-top: 30px;
          padding-top: 15px;
          border-top: 1px solid #ddd;
        }
        
        @media print {
          body {
            padding: 0;
            background-color: white;
          }
          
          .report-container {
            box-shadow: none;
            margin: 0;
          }
        }
      </style>
    </head>
    <body>
      <div class="report-container">
        <div class="header">
          <h1>گزارش حسابداری ${reportTypeLabel}</h1>
          <p>روزنامه خبر جنوب</p>
        </div>
        
        <div class="report-info">
          <div class="info-item">
            <label>نوع گزارش:</label>
            <value>${reportTypeLabel}</value>
          </div>
          <div class="info-item">
            <label>تاریخ گزارش:</label>
            <value>${reportDate}</value>
          </div>
          <div class="info-item">
            <label>تعداد آگهی‌ها:</label>
            <value>${advertisementCount}</value>
          </div>
          <div class="info-item">
            <label>مجموع درآمد:</label>
            <value>${totalAmount.toLocaleString('fa-IR')} ریال</value>
          </div>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>شماره قبض</th>
              <th>نام صاحب اگهی</th>
              <th>موضوع اگهی</th>
              <th>مبلغ (ریال)</th>
              <th>تاریخ</th>
            </tr>
          </thead>
          <tbody>
            ${advertisements
              .map(
                (ad) => `
              <tr>
                <td>${ad.receiptNumber}</td>
                <td>${ad.advertiserName}</td>
                <td>${ad.subject}</td>
                <td>${ad.amountInNumbers.toLocaleString('fa-IR')}</td>
                <td>${ad.issueDate}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
        
        <div class="summary">
          <div class="summary-row">
            <label>مجموع درآمد:</label>
            <value>${totalAmount.toLocaleString('fa-IR')} ریال</value>
          </div>
          <div class="summary-row">
            <label>تعداد آگهی‌ها:</label>
            <value>${advertisementCount}</value>
          </div>
          <div class="summary-row">
            <label>میانگین مبلغ هر آگهی:</label>
            <value>${(totalAmount / advertisementCount).toLocaleString('fa-IR')} ریال</value>
          </div>
        </div>
        
        <div class="footer">
          <p>این گزارش در تاریخ ${new Date().toLocaleDateString('fa-IR')} تهیه شده است.</p>
          <p>برای اطلاعات بیشتر با مدیریت تماس بگیرید.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
