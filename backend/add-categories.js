const mysql = require('mysql2/promise');
require('dotenv').config();

async function addSampleCategories() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('✓ Connected to database');

    const categories = [
      { name: 'Electronics', description: 'Electronic devices and gadgets' },
      { name: 'Clothing', description: 'Fashion and apparel' },
      { name: 'Home & Kitchen', description: 'Home appliances and kitchen items' },
      { name: 'Sports & Outdoors', description: 'Sports equipment and outdoor gear' },
      { name: 'Books', description: 'Books and literature' },
      { name: 'Toys & Games', description: 'Toys, games, and entertainment' }
    ];

    for (const category of categories) {
      try {
        const [result] = await connection.query(
          'INSERT INTO categories (name, description) VALUES (?, ?)',
          [category.name, category.description]
        );
        console.log(`✓ Added category: ${category.name}`);
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`  Category '${category.name}' already exists`);
        } else {
          throw error;
        }
      }
    }

    console.log('\n✅ Sample categories added successfully!\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

addSampleCategories();
