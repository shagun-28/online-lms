const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

const sendVerificationEmail = async (to, token) => {
  const url = `${process.env.CLIENT_URL}/verify-email/${token}`;
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: 'Verify your email',
    html: `<p>Click to verify your account:</p><a href="${url}">${url}</a>`,
  });
};

const sendResetEmail = async (to, token) => {
  const url = `${process.env.CLIENT_URL}/reset-password/${token}`;
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: 'Reset your password',
    html: `<p>Click to reset your password (valid 1 hour):</p><a href="${url}">${url}</a>`,
  });
};

module.exports = { sendVerificationEmail, sendResetEmail };