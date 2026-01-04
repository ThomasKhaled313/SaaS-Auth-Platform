const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const routes = require('./routes');
const resolveTenant = require('./middlewares/tenant.middleware');

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use('/api', resolveTenant, routes);

app.get('/health', (req, res)=>{
    res.json({status: 'OK'})
})

module.exports = app;