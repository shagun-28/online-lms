const PDFDocument = require('pdfkit');
const fs = require('fs');
const Certificate = require('../models/Certificate');
const crypto = require('crypto');

const generateCertificate = async (req, res) => {
  const { courseId } = req.params;
  const certificateId = crypto.randomBytes(8).toString('hex').toUpperCase();
  const filePath = `uploads/certificates/${certificateId}.pdf`;

  const doc = new PDFDocument({ size: 'A4', layout: 'landscape' });
  doc.pipe(fs.createWriteStream(filePath));
  doc.fontSize(28).text('Certificate of Completion', { align: 'center' });
  doc.moveDown();
  doc.fontSize(16).text(`Awarded to: ${req.user.name}`, { align: 'center' });
  doc.text(`Certificate ID: ${certificateId}`, { align: 'center' });
  doc.end();

  const cert = await Certificate.create({
    student: req.user._id,
    course: courseId,
    certificateId,
    fileUrl: `/${filePath}`,
  });

  res.json(cert);
};
module.exports = { generateCertificate };