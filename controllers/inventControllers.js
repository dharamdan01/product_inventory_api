const database = require('../models/users');

async function getData(req, res)
{
    const usersData = await database.find();
    let category = req.query.category;
    let price = req.query.sort;
        if(category)
            {
                category = category.toLowerCase();
               return res.status(200).json(usersData.filter((user) => user.category.toLowerCase() == category))
            }
            if(price)
            {
                let prices = [], users = [], sortPrice;
                await usersData.forEach((user, i) => {
                        prices.push(user.price);
                });

                if(price == 'price_asc')
                {
                    for(let i = 0; i < await usersData.length; i++)
                    {
                        sortPrice = Math.min(...prices);
                        await usersData.map((user) => {
                                if(user.price == sortPrice)
                                {
                                    users.push(user);
                                }
                        })
                        prices.splice(prices.indexOf(sortPrice), 1);
                    }
                    return res.status(200).json(users);
                }

                else if(price == 'price_des')
                {
                    for(let i = 0; i < await usersData.length; i++)
                    {
                        let sortPrice = Math.max(...prices);
                        await usersData.map((user) => {
                                if(user.price == sortPrice)
                                {
                                    users.push(user);
                                }
                        })
                        prices.splice(prices.indexOf(sortPrice), 1);
                        }
                        return res.status(200).json(users);
                }
                else return res.status(400).json({Error: "invalid input"});
            }
        return res.json(usersData);
}

async function getDataById(req, res)
{
    const user = await database.findById(req.params.id);
    if(!user)
    {
        return res.status(404).json({message: 'resources not found'});
    }

    return res.status(200).json(user);
}

async function updateDataById(req, res)
{
    const body = req.body;
    await database.findByIdAndUpdate(req.params.id, {name: body.name, price: body.price, quantity: body.quantity, category: body.category});
    return res.status(200).json({message: "success"});
}

async function deleteDataById(req, res)
{
    await database.findByIdAndDelete(req.params.id);
    return res.status(200).json({message: "success"});
}

async function createData(req, res)
{
    const body = req.body;
    if(!body.name || !body.price || !body.quantity || !body.category)
    {
        return res.status(400).json({message: "all fields are required"});
    }

    const result = await database.create({
        name: body.name,
        price: body.price,
        quantity: body.quantity,
        category: body.category,
        date: new Date(Date.now()),
    });

    return res.status(201).json({message: "success", id: result._id})
}

module.exports = {getData, getDataById, updateDataById, deleteDataById, createData};


