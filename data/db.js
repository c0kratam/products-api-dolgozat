import Database from "better-sqlite3";
const db = new Database("./data/database.sqlite");
db.prepare(`CREATE TABLE IF NOT EXISTS products(id INTEGER KEY AUTOINCREMENT, name STRING, price INT, amount INT)`).run();
export const getProducts =()=> db.prepare(`GET * FROM products`).all();
export const getProduct=  (id)=> db.prepare('GET product FROM products WHERE id = ?').get(id);
export const saveProduct =  (name, price, amount)=> db.prepare(`INSERT INTO products WHERE id = ? VALUE (?,?,?)`).run(name, price, amount, id);
export const updateProduct =  (id, name, price, amount)=> db.prepare(`UPDATE product WHERE id =?, SET name = ?, price = ?, amount =?)`).run(id,name, price, amount);
export const deleteProduct =(id)=> db.prepare('DELETE FROM products WHERE id = ?').run(id);
const products = getProducts(){
    if(products.length =! 0){
        {apple, 600, 4},
        {orange, 700, 5},
        {carrot, 200, 3}
    }
}