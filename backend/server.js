const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3003;

// Database connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Generate JWT token
const generateToken = (userId, role) => {
  return jwt.sign({ userId, role }, process.env.JWT_SECRET || 'your_jwt_secret_key_here', {
    expiresIn: '7d'
  });
};

// Test database connection on startup
pool.getConnection().then(connection => {
  console.log('✓ Database connected successfully');
  connection.release();
}).catch(error => {
  console.error('✗ Database connection failed:', error.message);
});

app.get('/', (req, res) => {
  res.json({ message: 'Backend is running' });
});

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key_here');
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  }
  next();
};

// Register route
app.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validate inputs
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const connection = await pool.getConnection();

    try {
      // Check if user already exists
      const [users] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
      
      if (users.length > 0) {
        return res.status(400).json({ message: 'Email already registered' });
      }

      // Hash password
      const hashedPassword = await bcryptjs.hash(password, 10);

      // Insert user
      const [result] = await connection.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, role || 'user']
      );

      const userId = result.insertId;
      const token = generateToken(userId, role || 'user');

      res.status(201).json({
        message: 'User registered successfully',
        token,
        userId,
        role: role || 'user'
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: error.message || 'Server error during registration' });
  }
});

// Login route
app.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Validate inputs
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const connection = await pool.getConnection();

    try {
      // Find user by email
      const [users] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);

      if (users.length === 0) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const user = users[0];

      // Check if user role matches (optional)
      if (role && user.role !== role) {
        return res.status(401).json({ message: `Invalid role. User is registered as ${user.role}` });
      }

      // Verify password
      const isPasswordValid = await bcryptjs.compare(password, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = generateToken(user.id, user.role);

      res.json({
        message: 'Login successful',
        token,
        userId: user.id,
        role: user.role
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: error.message || 'Server error during login' });
  }
});

// ==================== PRODUCT ROUTES ====================

// Get all products (public route)
app.get('/products', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    try {
      const [products] = await connection.query(`
        SELECT p.*, c.name as category_name, p.currency
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.id
        ORDER BY p.created_at DESC
      `);
      res.json(products);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error fetching products:', error.message);
    res.status(500).json({ message: 'Error fetching products' });
  }
});

// Get single product by ID
app.get('/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    try {
      const [products] = await connection.query(`
        SELECT p.*, c.name as category_name, p.currency
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.id = ?
      `, [id]);
      
      if (products.length === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }
      
      res.json(products[0]);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error fetching product:', error.message);
    res.status(500).json({ message: 'Error fetching product' });
  }
});

// Create product (admin only)
app.post('/products', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, description, price, stock, category_id, image_url } = req.body;

    if (!name || !price) {
      return res.status(400).json({ message: 'Product name and price are required' });
    }

    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO products (name, description, price, stock, category_id, image_url, currency) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, description || '', price, stock || 0, category_id || null, image_url || '', currency || 'INR']
      );

      res.status(201).json({
        message: 'Product created successfully',
        productId: result.insertId
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error creating product:', error.message);
    res.status(500).json({ message: 'Error creating product' });
  }
});

// Update product (admin only)
app.put('/products/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock, category_id, image_url } = req.body;

    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, category_id = ?, image_url = ? WHERE id = ?',
        [name, description, price, stock, category_id, image_url, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.json({ message: 'Product updated successfully' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error updating product:', error.message);
    res.status(500).json({ message: 'Error updating product' });
  }
});

// Delete product (admin only)
app.delete('/products/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query('DELETE FROM products WHERE id = ?', [id]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.json({ message: 'Product deleted successfully' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error deleting product:', error.message);
    res.status(500).json({ message: 'Error deleting product' });
  }
});

// ==================== CATEGORY ROUTES ====================

// Get all categories
app.get('/categories', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    try {
      const [categories] = await connection.query('SELECT * FROM categories ORDER BY name');
      res.json(categories);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error fetching categories:', error.message);
    res.status(500).json({ message: 'Error fetching categories' });
  }
});

// Create category (admin only)
app.post('/categories', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'INSERT INTO categories (name, description) VALUES (?, ?)',
        [name, description || '']
      );

      res.status(201).json({
        message: 'Category created successfully',
        categoryId: result.insertId
      });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error creating category:', error.message);
    res.status(500).json({ message: 'Error creating category' });
  }
});

// ==================== ORDER ROUTES ====================

// Get all orders (admin only)
app.get('/orders', verifyToken, isAdmin, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    try {
      const [orders] = await connection.query(`
        SELECT o.*, u.name as customer_name, u.email as customer_email
        FROM orders o
        JOIN users u ON o.user_id = u.id
        ORDER BY o.created_at DESC
      `);
      
      // Fetch items for each order
      const ordersWithItems = await Promise.all(orders.map(async (order) => {
        const [items] = await connection.query(`
          SELECT oi.*, p.name, p.image_url
          FROM order_items oi
          JOIN products p ON oi.product_id = p.id
          WHERE oi.order_id = ?
        `, [order.id]);
        return { ...order, items };
      }));
      
      res.json(ordersWithItems);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error fetching orders:', error.message);
    res.status(500).json({ message: 'Error fetching orders' });
  }
});

// Get user's orders
app.get('/orders/user', verifyToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    try {
      const [orders] = await connection.query(`
        SELECT o.*
        FROM orders o
        WHERE o.user_id = ?
        ORDER BY o.created_at DESC
      `, [req.userId]);
      
      // Fetch items for each order
      const ordersWithItems = await Promise.all(orders.map(async (order) => {
        const [items] = await connection.query(`
          SELECT oi.*, p.name, p.image_url, p.price
          FROM order_items oi
          JOIN products p ON oi.product_id = p.id
          WHERE oi.order_id = ?
        `, [order.id]);
        return { ...order, items };
      }));
      
      res.json(ordersWithItems);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error fetching user orders:', error.message);
    res.status(500).json({ message: 'Error fetching orders' });
  }
});

// Create order
app.post('/orders', verifyToken, async (req, res) => {
  try {
    const { items, total, address, paymentMethod } = req.body;

    if (!items || items.length === 0 || !total || !address) {
      return res.status(400).json({ message: 'Invalid order data' });
    }

    const connection = await pool.getConnection();
    try {
      // Start transaction
      await connection.beginTransaction();

      // Create order
      const [orderResult] = await connection.query(
        'INSERT INTO orders (user_id, total_amount, shipping_address, status) VALUES (?, ?, ?, ?)',
        [req.userId, total, address, 'pending']
      );

      const orderId = orderResult.insertId;

      // Insert order items
      for (const item of items) {
        await connection.query(
          'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
          [orderId, item.id, item.quantity, Number(item.price)]
        );

        // Update product stock
        await connection.query(
          'UPDATE products SET stock = stock - ? WHERE id = ?',
          [item.quantity, item.id]
        );
      }

      await connection.commit();

      res.status(201).json({
        message: 'Order created successfully',
        orderId: orderId
      });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error creating order:', error.message);
    res.status(500).json({ message: 'Error creating order' });
  }
});

// Update order status (admin only)
app.put('/orders/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'UPDATE orders SET status = ? WHERE id = ?',
        [status, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.json({ message: 'Order updated successfully' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error updating order:', error.message);
    res.status(500).json({ message: 'Error updating order' });
  }
});

// ==================== USER MANAGEMENT ROUTES (ADMIN) ====================

// Get all users (admin only)
app.get('/users', verifyToken, isAdmin, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    try {
      const [users] = await connection.query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
      res.json(users);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error fetching users:', error.message);
    res.status(500).json({ message: 'Error fetching users' });
  }
});

// Update user (admin only)
app.put('/users/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body;

    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?',
        [name, email, role, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ message: 'User updated successfully' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error updating user:', error.message);
    res.status(500).json({ message: 'Error updating user' });
  }
});

// Delete user (admin only)
app.delete('/users/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query('DELETE FROM users WHERE id = ?', [id]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ message: 'User deleted successfully' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error deleting user:', error.message);
    res.status(500).json({ message: 'Error deleting user' });
  }
});

// ==================== CATEGORY MANAGEMENT ROUTES (ADMIN) ====================

// Delete category (admin only)
app.delete('/categories/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query('DELETE FROM categories WHERE id = ?', [id]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Category not found' });
      }

      res.json({ message: 'Category deleted successfully' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error deleting category:', error.message);
    res.status(500).json({ message: 'Error deleting category' });
  }
});

// Update category (admin only)
app.put('/categories/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'UPDATE categories SET name = ?, description = ? WHERE id = ?',
        [name, description || '', id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Category not found' });
      }

      res.json({ message: 'Category updated successfully' });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error updating category:', error.message);
    res.status(500).json({ message: 'Error updating category' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});