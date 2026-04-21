const isEmail = (email) => {
  try {
    return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
  } catch (error) {
    throw new Error(error.message);
  }
};

const isPhone = (phone) => {
  try {
    return /^[6-9]\d{9}$/.test(phone);
  } catch (error) {
    throw new Error(error.message);
  }
};

const isPassword = (password) => {
  try {
    return /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[\W_])[^\s]{8,}$/.test(password);
  } catch (error) {
    throw new Error(error.message);
  }
};

const isNumber = (value) => {
  try {
    return !isNaN(parseFloat(value)) && isFinite(value);
  } catch (error) {
    throw new Error(error.message);
  }
};

const isDomain = (domain) => {
  try {
    return /^(?!www\.)(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(domain);
  } catch (error) {
    throw new Error(error.message);
  }
};

const isValidURL = (url) => {
  try {
    const domain = new URL(url);
    if (!domain?.protocol) return false;
    if (!["http:", "https:"]?.includes(domain?.protocol)) return false;
    return true;
  } catch (error) {
    throw new Error(error.message);
  }
};

const nonEmptyArrayValidation = (arr = []) => {
  try {
    return Array.isArray(arr) && arr?.length > 0;
  } catch (error) {
    throw new Error(error.message);
  }
};

const arrayElementValidation = (inputArray = [], mainArray = []) => {
  try {
    if (!Array.isArray(inputArray) || inputArray?.length <= 0) return false;
    if (!Array.isArray(mainArray) || mainArray?.length <= 0) return false;
    if (inputArray?.findIndex((item) => mainArray?.includes(item)) === -1) return false;
    return true;
  } catch (error) {
    throw new Error(error.message);
  }
};

const hostValidation = (domain) => {
  const regex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.[a-zA-Z]{2,}$/;
  const cleanedDomain = domain.toLowerCase().replace(/\.$/, ""); // remove trailing dot
  return regex.test(cleanedDomain);
};

module.exports = {
  isEmail,
  isPhone,
  isPassword,
  isNumber,
  isDomain,
  isValidURL,
  nonEmptyArrayValidation,
  arrayElementValidation,
  hostValidation,
};
