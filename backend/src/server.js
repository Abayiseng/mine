const express = require('express');
const cors = require('cors');
const register = require('./routes/register');
const login = require('./routes/login');
const productIn = require('./routes/productIn');
const product = require('./routes/product');
const productOut = require('./routes/productOut');
const reportRoutes = require('./routes/reports');
const app = express();
app.use (express.json());
app.use (cors());

app.use('/API', register);
app.use('/API', login);
app.use('/API', productIn);
app.use('/API', product);
app.use('/API', productOut);
app.use('/API', reportRoutes);


const PORT= 5000;
app.listen(PORT, () => {
    console.log(`Server is running on: http://localhost:${PORT}`);
});
module.exports = app;