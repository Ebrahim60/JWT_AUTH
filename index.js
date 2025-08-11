const app = require('./app');
const DBConnection = require('./Config/Db');
require('dotenv').config();

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`server is running at http://localhost:${port}`);
    DBConnection();
});