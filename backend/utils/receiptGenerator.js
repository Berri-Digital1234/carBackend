import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

/**
 * Generate a PDF receipt for a booking
 * @param {Object} booking - The booking object
 * @param {Object} car - The car object
 * @param {Object} user - The user object
 * @returns {Promise<Buffer>} - Promise that resolves to PDF buffer
 */
export const generateReceiptPDF = (booking, car, user) => {
  return new Promise((resolve, reject) => {
    try {
      // Create a document
      const doc = new PDFDocument({
        size: 'A4',
        margin: 50
      });

      // Store PDF data in a buffer
      const chunks = [];
      doc.on('data', chunk => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Company Header
      doc.fontSize(20).text('CAR RENTAL RECEIPT', { align: 'center' });
      doc.moveDown();

      // Company Info
      doc.fontSize(10)
        .text('Premium Auto Rentals', { align: 'center' })
        .text('123 Auto Street, Car City', { align: 'center' })
        .text('Phone: (123) 456-7890 | Email: info@autorentals.com', { align: 'center' });
      doc.moveDown();

      // Horizontal line
      doc.moveTo(50, doc.y)
        .lineTo(550, doc.y)
        .stroke();
      doc.moveDown();

      // Customer Info
      doc.fontSize(12).text('BILL TO:', 50, doc.y);
      doc.fontSize(10)
        .text(`${user.name}`, 50, doc.y + 15)
        .text(`${user.email}`, 50, doc.y + 30);
      doc.moveDown(3);

      // Receipt Info
      const receiptDate = new Date().toLocaleDateString();
      const receiptNumber = `RCT-${booking._id.toString().substring(0, 8).toUpperCase()}`;

      doc.fontSize(10)
        .text(`Receipt #: ${receiptNumber}`, 400, 150)
        .text(`Date: ${receiptDate}`, 400, 165)
        .text(`Booking ID: ${booking._id.toString()}`, 400, 180);
      doc.moveDown(2);

      // Booking Details Table Header
      doc.fontSize(12).text('BOOKING DETAILS', 50, doc.y);
      doc.moveDown();

      // Table Headers
      doc.fontSize(10)
        .text('Description', 50, doc.y)
        .text('Days', 300, doc.y, { width: 100, align: 'center' })
        .text('Rate', 400, doc.y, { width: 100, align: 'right' })
        .text('Amount', 500, doc.y, { width: 100, align: 'right' });

      // Horizontal line
      doc.moveTo(50, doc.y + 15)
        .lineTo(550, doc.y + 15)
        .stroke();
      doc.moveDown();

      // Booking Details
      doc.fontSize(10)
        .text(`${car.brand} ${car.model}`, 50, doc.y)
        .text(`${booking.rentalDays}`, 300, doc.y, { width: 100, align: 'center' })
        .text(`₦${car.price.toFixed(2)}`, 400, doc.y, { width: 100, align: 'right' })
        .text(`₦${booking.totalPrice.toFixed(2)}`, 500, doc.y, { width: 100, align: 'right' });

      doc.moveDown();

      // Additional charges (if any)
      // For now, we'll just show the total
      doc.moveDown();

      // Total Amount
      doc.moveTo(350, doc.y)
        .lineTo(550, doc.y)
        .stroke();

      doc.fontSize(12)
        .text('TOTAL AMOUNT:', 350, doc.y + 10)
        .text(`₦${booking.totalPrice.toFixed(2)}`, 500, doc.y + 10, { width: 100, align: 'right' });

      doc.moveDown(2);

      // Payment Info
      doc.fontSize(12).text('PAYMENT INFORMATION', 50, doc.y);
      doc.moveDown();

      doc.fontSize(10)
        .text(`Payment Method: ${booking.paymentMethod || 'N/A'}`, 50, doc.y)
        .text(`Transaction ID: ${booking.transactionId || 'N/A'}`, 50, doc.y + 15)
        .text(`Payment Status: ${booking.paymentStatus || 'N/A'}`, 50, doc.y + 30);

      doc.moveDown(2);

      // Booking Dates
      doc.fontSize(12).text('RENTAL PERIOD', 50, doc.y);
      doc.moveDown();

      doc.fontSize(10)
        .text(`Pickup Date: ${new Date(booking.pickupDate).toLocaleDateString()}`, 50, doc.y)
        .text(`Return Date: ${new Date(booking.returnDate).toLocaleDateString()}`, 50, doc.y + 15);

      doc.moveDown(3);

      // Footer
      doc.fontSize(10)
        .text('Thank you for choosing our car rental service!', { align: 'center' })
        .text('For any inquiries, please contact our customer service.', { align: 'center' });

      // Finalize PDF file
      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Save receipt to file system
 * @param {Buffer} pdfBuffer - PDF buffer
 * @param {string} filename - Filename to save
 * @returns {string} - Path to saved file
 */
export const saveReceiptToFile = (pdfBuffer, filename) => {
  const receiptsDir = path.join(process.cwd(), 'receipts');
  
  // Create receipts directory if it doesn't exist
  if (!fs.existsSync(receiptsDir)) {
    fs.mkdirSync(receiptsDir, { recursive: true });
  }

  const filePath = path.join(receiptsDir, filename);
  fs.writeFileSync(filePath, pdfBuffer);
  return filePath;
};