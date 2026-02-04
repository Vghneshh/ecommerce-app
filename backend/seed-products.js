const mysql = require('mysql2/promise');
require('dotenv').config();

async function seedProducts() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('✓ Connected to database');

    // Check if products already exist
    const [existingProducts] = await connection.query('SELECT COUNT(*) as count FROM products');
    
    if (existingProducts[0].count > 0) {
      console.log('✓ Products already exist in database');
      await connection.end();
      return;
    }

    // Sample products data
    const products = [
      {
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones',
        price: 899.99,
        currency: 'INR',
        stock: 50,
        image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Smart Watch',
        description: 'Feature-rich smartwatch',
        price: 1999.99,
        currency: 'INR',
        stock: 30,
        image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Laptop Mouse',
        description: 'Ergonomic wireless mouse',
        price: 455.99,
        currency: 'INR',
        stock: 100,
        image_url: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical keyboard with tactile switches',
        price: 1229.99,
        currency: 'INR',
        stock: 40,
        image_url: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Laptop Keyboard',
        description: 'Laptop keyboard wireless',
        price: 2339.99,
        currency: 'INR',
        stock: 25,
        image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable Bluetooth speaker with deep bass',
        price: 2599.99,
        currency: 'INR',
        stock: 35,
        image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Desktop Monitor',
        description: 'super Amoled display',
        price: 5634.99,
        currency: 'INR',
        stock: 15,
        image_url: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'RGB Keyboard',
        description: 'rgb keyboard',
        price: 1999.99,
        currency: 'INR',
        stock: 45,
        image_url: 'https://images.unsplash.com/photo-1629429407759-01cd3d7cfb38?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Noise Cancelling Earbuds',
        description: 'True wireless earbuds with active noise cancellation',
        price: 1799.99,
        currency: 'INR',
        stock: 60,
        image_url: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Juice Mug',
        description: 'Mojito Mug with lid and straw',
        price: 149.99,
        currency: 'INR',
        stock: 200,
        image_url: 'https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Gaming Chair',
        description: 'Ergonomic gaming chair with lumbar support',
        price: 2499.99,
        currency: 'INR',
        stock: 20,
        image_url: 'https://images.unsplash.com/photo-1598300053651-30db8c28a4ac?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Printer',
        description: 'printer with scanning facility',
        price: 29999.99,
        currency: 'INR',
        stock: 8,
        image_url: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Kitchen Set',
        description: 'Kitchen utensils set',
        price: 399.99,
        currency: 'INR',
        stock: 80,
        image_url: 'https://images.unsplash.com/photo-1581349485608-9469926a8e5e?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Gym Equipments',
        description: 'Gym equipment set for home workouts',
        price: 1999.99,
        currency: 'INR',
        stock: 12,
        image_url: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Ceiling Lamp',
        description: 'Lamp for ceiling',
        price: 4999.99,
        currency: 'INR',
        stock: 22,
        image_url: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=400&q=80'
      }
    ];

    // Insert products
    for (const product of products) {
      await connection.query(
        'INSERT INTO products (name, description, price, currency, stock, image_url) VALUES (?, ?, ?, ?, ?, ?)',
        [product.name, product.description, product.price, product.currency, product.stock, product.image_url]
      );
    }

    console.log(`✓ Successfully added ${products.length} products to the database`);
    console.log('\n✅ Database seeding completed successfully!\n');

  } catch (error) {
    console.error('❌ Error during database seeding:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run the seeding
seedProducts();
