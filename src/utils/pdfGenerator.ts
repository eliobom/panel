import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { PurchaseOrder } from '../lib/supabase';

export async function generatePurchaseOrderPDF(purchaseOrder: PurchaseOrder, clientName?: string): Promise<void> {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.text('Purchase Order', 105, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.text(`Order Number: ${purchaseOrder.order_number}`, 20, 40);
  doc.text(`Date: ${new Date(purchaseOrder.order_date).toLocaleDateString()}`, 20, 50);
  doc.text(`Supplier: ${purchaseOrder.supplier}`, 20, 60);
  
  if (clientName) {
    doc.text(`Client: ${clientName}`, 20, 70);
  }
  
  // Status
  doc.setFontSize(10);
  doc.text(`Status: ${purchaseOrder.status.toUpperCase()}`, 20, 85);
  
  // Items table
  let yPosition = 100;
  doc.setFontSize(12);
  doc.text('Items:', 20, yPosition);
  yPosition += 10;
  
  // Table headers
  doc.setFontSize(10);
  doc.text('Item Name', 20, yPosition);
  doc.text('Quantity', 80, yPosition);
  doc.text('Price', 120, yPosition);
  doc.text('Total', 160, yPosition);
  
  yPosition += 7;
  doc.line(20, yPosition, 190, yPosition);
  yPosition += 7;
  
  // Table items
  purchaseOrder.items.forEach((item, index) => {
    const itemTotal = item.quantity * item.price;
    doc.text(item.name, 20, yPosition);
    doc.text(item.quantity.toString(), 80, yPosition);
    doc.text(`$${item.price.toFixed(2)}`, 120, yPosition);
    doc.text(`$${itemTotal.toFixed(2)}`, 160, yPosition);
    yPosition += 7;
  });
  
  yPosition += 5;
  doc.line(20, yPosition, 190, yPosition);
  yPosition += 10;
  
  // Total
  doc.setFontSize(12);
  doc.text(`Total Amount: $${purchaseOrder.total_amount.toFixed(2)}`, 160, yPosition);
  
  // Footer
  yPosition = 280;
  doc.setFontSize(10);
  doc.text('Generated on ' + new Date().toLocaleDateString(), 105, yPosition, { align: 'center' });
  
  // Save the PDF
  doc.save(`purchase-order-${purchaseOrder.order_number}.pdf`);
}

export async function generatePurchaseOrderFromElement(elementId: string, filename: string): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id ${elementId} not found`);
  }
  
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true
  });
  
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  
  const imgWidth = 210;
  const pageHeight = 297;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  let heightLeft = imgHeight;
  let position = 0;
  
  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;
  
  while (heightLeft >= 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }
  
  pdf.save(filename);
}
