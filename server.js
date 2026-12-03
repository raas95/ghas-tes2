// SENGAJA RENTAN (interprocedural SQL injection) — fixture uji Joern vs Semgrep.
// JANGAN dipakai di produksi.
const express = require('express');
const db = require('./db');

const app = express();

// Query disusun dari parameter fungsi, bukan langsung dari req.
// Semgrep CE menganalisis taint per-fungsi, jadi tidak tahu `name` berasal dari req.query.
// Joern mengikuti aliran data lintas fungsi: req.query.name -> findUserByName(name) -> db.query(sql).
function findUserByName(name) {
  const sql = "SELECT id, name FROM users WHERE name = '" + name + "'";
  return db.query(sql);
}

app.get('/user', (req, res) => {
  const name = req.query.name;
  const rows = findUserByName(name);
  res.json({ rows });
});

app.listen(3000);
