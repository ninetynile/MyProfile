const express = require('express');
const financeRoutes = require('./routes/financeRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/finance', financeRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});