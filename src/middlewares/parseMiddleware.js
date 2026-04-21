const convertNestedKeysToObject = (data) => {
  const result = {};

  for (const key in data) {
    const parts = key.split("[").map((part) => part.replace("]", ""));
    let currentObj = result;

    for (const part of parts) {
      if (!currentObj[part]) {
        currentObj[part] = {};
      }

      if (part === parts[parts.length - 1]) {
        currentObj[part] = data[key];
      }

      currentObj = currentObj[part];
    }
  }

  return result;
}

const parseToObject = (req, res, next) => {
  if (req?.body && Object.keys(req?.body).length) {
    req.body = convertNestedKeysToObject({ ...req.body, ...(req.files || {}) });
  }
  next();
};

module.exports = {
  parseToObject
}