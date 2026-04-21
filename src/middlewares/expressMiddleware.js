const setHeaders = (req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  next();
};

const trimStringValues = (obj) => {
  if (Array.isArray(obj)) {
    obj.forEach((element, index) => {
      if (typeof element === 'string') {
        obj[index] = element.trim();
      } else if (typeof element === 'object') {
        trimStringValues(element); // Recursively trim string values in nested objects/arrays
      }
    });
  } else if (typeof obj === 'object' && obj !== null) {
    for (const key in obj) {
      if (typeof obj[key] === 'string') {
        obj[key] = obj[key].trim();
      } else if (typeof obj[key] === 'object') {
        trimStringValues(obj[key]); // Recursively trim string values in nested objects/arrays
      }
    }
  }
}

const trimRequestBody = (req, res, next) => {
  if (["POST", "PUT"].includes(req.method) && req.body && Object.entries(req.body)) {
    trimStringValues(req.body);
  }
  next();
};

const handleOptionsMethod = (req, res, next) => {
  if (req.method === "OPTIONS") {
    res.header("Access-Control-Allow-Methods", "PUT, POST, DELETE, GET");
    return res.status(200).json({});
  }
  next();
};

module.exports = {
  setHeaders,
  trimRequestBody,
  handleOptionsMethod
}