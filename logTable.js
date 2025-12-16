import sqlite3 from 'sqlite3';
import {open} from 'sqlite';
import path from 'node:path';

async function viewAllProducts() {
    // 1. Open Databse
    const db = await open({
        filename: path.join('database.db'),
        driver: sqlite3.Database
    });

    // 2. We run SELECT query inside try{} catch{} to catch any error if we run into them.
    try {

        //First to select all the things in products table and store it in a variable. [db.all() will return and array of objects]


        const products = await db.all('SELECT * FROM products');

        //Second we choose columns which we want to display and that we do by using .map() method as we are dealing with an array consisting of Objects. 
        //Then we are destructuring the object, basically picking keys from the object we want(columns).
        //[The table is returned to us in form of an array, and each object inside the array is a row.]



        const toDisplayItems = products.map(({id, title, artist, year, genre, price, stock}) => {
            return {id, title, artist, year, genre, price, stock}
        })
        
        // Now we display the toDisplayItems varible using .table() method.
        console.table(toDisplayItems);
        
    } catch(err) {

        console.log("Error fetching products", err.message)
    
    } finally {    
    // 3. Close Database always.
        await db.close()

    }


}

viewAllProducts()