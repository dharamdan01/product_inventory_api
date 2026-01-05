const express = require('express');
const app = express(); 

const {connectMongoDB} = require('./connection');
const {logReqRes} = require('./middlewares/index');                   
const router = require('./routes/index');
const PORT = 5000;

//connection
connectMongoDB('mongodb://127.0.0.1:27017/inventory-system-api')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log('Error: ', err));

//middlewares
app.use(express.urlencoded({extended: false}));
app.use(logReqRes("log.txt"));

//routes
app.use("/inventory-api", router);


app.listen(PORT, () => {
    console.log(`Server started at PORT: ${PORT}`);
});





