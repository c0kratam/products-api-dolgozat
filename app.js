import * as db from './data/db.js';
import express from 'express';
import cors from 'cors';

const PORT = 3311;
const app = PORT;

app.use(json())
app.use(express.static('public'))
app.use(cors())

app.get("/api/products" =(req,res)=>{
    const products = db.getProducts();
    res.status(200).json(products);
})

app.post("/api/products"=(req,res)=>{
    const {name, price, amount} = req.body;
    if(!name || !price || !amount){
        res.status(400).json("Missing some data")
    }
    try{
        const product = db.getProduct(saved.lastInsertedRowId);
        const saved= db.savedProduct(name, price, amount, id);
        res.status(201).json("Product saved")
    }
    catch(error){
        res.status(400).json(error.message);
    }
})

app.put("/api/product/:id"=(req,res)=>{
    const {name, price, amount, id }=req.params.id;
    const exists = db.getProducts(id);
    if(!exists){
        res.status(404).json("Product not found");
    }
    try{
        const updated = db.updateProduct(name, price, amount, id)
        const product = db.getProduct(id)
        res.status(200).json("Product update successful")
    }
    catch(error){
        res.status(400).json(error.message)
    }
})

app.listen(PORT =(res)=>
    res.status(200).json("Server runs on PORT" + PORT));
