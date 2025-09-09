export const selectCount = (state) => state.count;

export const selectPaginatedHistory = (state) => {
  const { values, page, perPage } = state.history;
  const start = (page - 1) * perPage;
  const end = start + perPage;
  return values.slice(start, end); // cached "page view"
};

export const selectTotalPages = (state) => {
  const { values, perPage } = state.history;
  return Math.ceil(values.length / perPage);
};
