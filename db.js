// Stub DB sederhana agar fixture tidak butuh database sungguhan.
module.exports = {
  query(sql) {
    return [{ sql }];
  },
};
