require('dotenv').config();

const express = require('express');
const path = require('path');
const helmet = require('helmet');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('trust proxy', 1);
app.use(helmet());
app.disable('x-powered-by');
app.use(express.json({ limit: '15kb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname), { index: 'index.html', dotfiles: 'ignore' }));

app.use('/', apiRoutes);

app.listen(PORT, () => {
  console.log(`Texzara website running on http://localhost:${PORT}`);
});
