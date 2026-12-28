const express = require('express');
const morgan = require('morgan');

const app = express();
const tourRouter = require('./routes/tourRoutes');
const userRouter = require('./routes/userRoutes');

// MIDDLEWARE.

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev')); // Console logs requests.
}

app.use(express.json()); // Middleware. Allows us access to the json on the req.body.

// Custom middleware.
app.use((req, res, next) => {
  // console.log('Sup from the middleware 👋');
  next();
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

// ROUTERS.

app.use('/api/v1/tours', tourRouter);
app.use('/api/v1/users', userRouter);

// 4) START SERVER.
module.exports = app;
