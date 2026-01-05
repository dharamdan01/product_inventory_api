const fs = require('fs');

function logReqRes(filename)
{
    return (req, res, next) => {
        fs.appendFile(filename, `\n ${new Date(Date.now()).toLocaleString()} : ${req.method}\n`, (data, err) => {
            next();
        })
    } 
}

module.exports = {logReqRes,}