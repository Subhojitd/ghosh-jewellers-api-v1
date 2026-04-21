const parseFormData = (req, res, next) => {
  if (!req.body) return next();

  const parsedBody = {};

  for (const key in req.body) {
    const value = req.body[key];

    if (typeof value === "string") {
      try {
        parsedBody[key] = JSON.parse(value);
      } catch {
        parsedBody[key] = value; // keep as string
      }
    } else {
      parsedBody[key] = value;
    }
  }

  req.body = parsedBody;
  next();
};

module.exports = parseFormData;