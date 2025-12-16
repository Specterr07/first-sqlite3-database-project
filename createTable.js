import sqlite3 from 'sqlite3';
import {open} from 'sqlite';
import path from 'node:path';

async function createTable() {

    //1. Open Databse
    const db = await open({
        filename: path.join('database.db'),
        driver: sqlite3.Database
    }); // open() takes an object {} with filename and driver as key to make a file to store database.


    //2. Execute Queries
    await db.exec(`
        CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL, 
        artist TEXT NOT NULL,
        price REAL NOT NULL,
        image TEXT NOT NULL,
        year INTEGER,
        genre TEXT,
        stock INTEGER ) 
    `);


    //3. Close Databse
    await db.close();
    console.log('Created a table successfully');

    //4. All inside an Async Function.
}

createTable();