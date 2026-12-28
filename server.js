const mongoose = require('mongoose');
const dotenv = require('dotenv'); // Needs to go before app.
dotenv.config({ path: './config.env' });

const app = require('./app');

const DB = process.env.DATABASE.replace(
  '<PASSWORD>',
  process.env.DATABASE_PASSWORD,
);

// Connect to the database.
mongoose
  .connect(DB, {
    useNewUrlParser: true, // URL warning
    useUnifiedTopology: true, // Server Discovery and Monitoring warning
    useCreateIndex: true, // ensureIndex warning
    useFindAndModify: false, // prevents a related warning later
  })
  .then(() => console.log('DB connection successful'));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});

// npm i eslint prettier eslint-config-prettier eslint-plugin-prettier eslint-config-airbnb eslint-plugin-node eslint-plugin-import eslint-plugin-jsx-a11y eslint-plugin-react --save-dev
