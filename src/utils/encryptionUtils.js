const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const SECRET_KEY = process.env.ENCRYPTION_KEY;

const hashPassword = (password) => {
  try {
    const salt = bcrypt.genSaltSync(10);
    return bcrypt.hashSync(password, salt);
  } catch (error) {
    throw new Error(error.message);
  }
};

const comparePassword = (password, hash) => {
  try {
    return bcrypt.compareSync(password, hash);
  } catch (error) {
    throw new Error(error.message);
  }
};

const encryptText = (text, length = 16) => {
  try {
    const ENCRYPTION_KEY = crypto.createHash("sha256").update(SECRET_KEY).digest();
    const iv = crypto.randomBytes(length);
    const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPTION_KEY, iv);
    let encrypted = cipher.update(text);
    encrypted = Buffer.concat([encrypted, cipher.final()]);
    return iv.toString("hex") + ":" + encrypted.toString("hex");
  } catch (error) {
    throw new Error(error.message);
  }
};

const decryptText = (text) => {
  try {
    const ENCRYPTION_KEY = crypto.createHash("sha256").update(SECRET_KEY).digest();
    const parts = text.split(":");
    const iv = Buffer.from(parts[0], "hex");
    const encryptedText = Buffer.from(parts[1], "hex");
    const decipher = crypto.createDecipheriv("aes-256-cbc", ENCRYPTION_KEY, iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString();
  } catch (error) {
    throw new Error(error.message);
  }
};

const generateOTP = () => {
  try {
    const min = 100000;
    const max = 999999;
    const otp = Math.floor(Math.random() * (max - min + 1)) + min;
    return otp.toString();
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = {
  hashPassword,
  comparePassword,
  encryptText,
  decryptText,
  generateOTP,
};
