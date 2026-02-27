const express = require('express');
const path = require('path');

const app = express();

// set views folder (FIXED: "vires" → "views")
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.get('/home', (req, res) => {
  const subjects = ["DevOps", "CC", "SPM", "CD", "CNS", "MPMC","CC LAB" ,"CNS LAB"];
  res.render('sample', { sub: subjects }); // no .pug needed
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});