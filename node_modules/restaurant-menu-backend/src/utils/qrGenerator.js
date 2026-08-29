const QRCode = require('qrcode');

/**
 * Generates QR Code Data URL or Buffer.
 */
const generateQRCodeDataURL = async (text, options = {}) => {
  return await QRCode.toDataURL(text, {
    width: options.width || 400,
    margin: options.margin || 2,
    color: {
      dark: options.darkColor || '#000000',
      light: options.lightColor || '#ffffff',
    },
  });
};

const generateQRCodeBuffer = async (text, options = {}) => {
  return await QRCode.toBuffer(text, {
    width: options.width || 400,
    margin: options.margin || 2,
  });
};

module.exports = {
  generateQRCodeDataURL,
  generateQRCodeBuffer,
};
