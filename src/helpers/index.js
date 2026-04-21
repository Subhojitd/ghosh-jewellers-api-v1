const searchQueryBuilder = (query, properties = ["name"]) => {
  const finalParams = { deleted_at: null };
  const searchParams = [];
  if (query.keyword && query.keyword !== "") {
    properties.forEach((property) => {
      searchParams.push({ [property]: { $regex: query.keyword, $options: "i" } });
    });
    finalParams["$or"] = searchParams;
  }

  if (query.dateRange && query.dateRange.start && query.dateRange.end) {
    finalParams.created_at = {
      $gte: new Date(query.dateRange.start),
      $lte: new Date(query.dateRange.end),
    };
  }

  return finalParams;
};

module.exports = {
  searchQueryBuilder
}