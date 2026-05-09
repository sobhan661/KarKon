import express from 'express';

const app = express();
const port = 5000;

app.get('/', (req, res) => {
  res.redirect('/home');
});

app.get('/home', (req, res) => {
  res.send('<h1>Works</h1>');
});

app.listen(port, (err) => {
  if (err) console.log(err);
  else console.log(`running on port ${port}`);
});
