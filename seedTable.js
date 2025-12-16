import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'
import { vinyl } from './data.js'

async function seedTable() {

 // 1. Open Databse
  const db = await open({
    filename: path.join('database.db'),
    driver: sqlite3.Database
  })

// 2. Execute Queries. [Here we are using INSERT]
  try {

    await db.exec('BEGIN TRANSACTION'); // start an exec here.

    // Running a for_of loop to populate wach object from vinyl to the DB, single row at a time using db.run()
    for (const {title, artist, price, image, year, genre, stock} of vinyl) {
      await db.run(`
        INSERT INTO products (title, artist, price, image, year, genre, stock) VALUES (?, ?, ?, ?, ?, ?, ?)`, [title, artist, price, image, year, genre, stock]);
    };

    await db.exec('COMMIT'); // end the exec here.
  
    console.log('All records inserted successfully.')

  } catch (err) {
// 3. Important to use 'ROLLBACK' in the catch section to rollback all the inserts before the error so we dont create duplicate data.
    await db.exec('ROLLBACK')
    console.error('Error inserting data:', err.message)

  } finally {

// 4. Close Databse always.
    await db.close()
    console.log('Database connection closed.')

  }


}

seedTable()