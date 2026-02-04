import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';
import {
  Container,
  Box,
  Grid,
  Typography,
  Button,
  Skeleton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ProductCard from './ProductCard';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch products from API
    fetchProducts();
    // Load cart from localStorage
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(savedCart);
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    const sampleProducts = [
      {
        id: 1,
        name: 'Wireless Headphones',
        price: 899.99,
        image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
        description: 'High-quality wireless headphones'
      },
      {
        id: 2,
        name: 'Smart Watch',
        price: 1999.99,
        image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
        description: 'Feature-rich smartwatch'
      },
      {
        id: 3,
        name: 'Laptop Mouse',
        price: 455.99,
        image_url: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=400&q=80',
        description: 'Ergonomic wireless mouse'
      },
      {
        id: 4,
        name: 'Mechanical Keyboard',
        price: 1229.99,
        image_url: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=400&q=80',
        description: 'RGB mechanical keyboard with tactile switches'
      },
      {
        id: 5,
        name: 'Laptop Keyboard',
        price: 2339.99,
        image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&q=80',
        description: 'laptop keyboard wireless'
      },
      {
        id: 6,
        name: 'Bluetooth Speaker',
        price: 2599.99,
        image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=80',
        description: 'Portable Bluetooth speaker with deep bass'
      },
      {
        id: 7,
        name: 'Desktop Monitor',
        price: 5634.99,
        image_url: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=400&q=80',
        description: 'super Amoled display'
      },
      {
        id: 8,
        name: 'Keyboard',
        price:1999.99,
        image_url: 'https://images.unsplash.com/photo-1629429407759-01cd3d7cfb38?auto=format&fit=crop&w=400&q=80',
        description: 'rgb keyboard'
      },
      {
        id: 9,
        name: 'Noise Cancelling Earbuds',
        price: 1799.99,
        image_url: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=400&q=80',
        description: 'True wireless earbuds with active noise cancellation'
      },
      {
        id: 10,
        name: 'Juice Mug',
        price: 149.99,
        image_url: 'https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&w=400&q=80',
        description: 'MOjito Mug with lid and straw'
      },
      {
        id: 11,
        name: 'Gaming Chair',
        price: 2499.99,
        image_url: 'https://images.unsplash.com/photo-1598300053651-30db8c28a4ac?auto=format&fit=crop&w=400&q=80',
        description: 'Ergonomic gaming chair with lumbar support'
      },
      {
        id: 12,
        name: 'Printer',
        price: 29999.99,
        image_url: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=400&q=80',
        description: 'printer with scanning facility'
      },
      {
        id: 13,
        name: 'Kitchen Set',
        price: 399.99,
        image_url: 'https://images.unsplash.com/photo-1581349485608-9469926a8e5e?auto=format&fit=crop&w=400&q=80',
        description: 'Kitchen utensils set'
      },
      {
        id: 14,
        name: 'Gym Equipments',
        price: 1999.99,
        image_url: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=400&q=80',
        description: 'Gym equipment set for home workouts'
      },
      
      {
        id: 15,
        name: 'Ceiling Lamp',
        price: 4999.99,
        image_url: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=400&q=80',
        description: 'Lamp for ceiling'
      }
    ];

    try {
      const response = await API.get('/products');
      const fetched = response.data || [];

      // If backend is empty or not an array, show sample data
      if (!Array.isArray(fetched) || fetched.length === 0) {
        setProducts(sampleProducts);
      } else {
        setProducts(fetched);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products. Showing sample products.');
      // Set sample products as fallback when API fails
      setProducts(sampleProducts);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProductIndex = existingCart.findIndex(item => item.id === product.id);
    
    if (existingProductIndex !== -1) {
      existingCart[existingProductIndex].quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    setCart(existingCart);
    // Toast notification will be handled by the ProductCard component
  };

  const buyNow = (product) => {
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProductIndex = existingCart.findIndex(item => item.id === product.id);
    
    if (existingProductIndex !== -1) {
      existingCart[existingProductIndex].quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    navigate('/user/checkout');
  };

  // Filter products based on search
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ width: '100%', backgroundColor: '#f1f3f6', minHeight: '100vh' }}>
      {/* Search Bar */}
      <Box
        sx={{
          backgroundColor: 'white',
          borderBottom: '1px solid #eaeaea',
          padding: '16px 0',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 1px 3px rgba(0,0,0,.08)'
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              backgroundColor: '#f1f3f6',
              borderRadius: '4px',
              padding: '8px 12px',
              border: '1px solid #e0e0e0',
              '&:focus-within': {
                border: '1px solid #2874f0',
                boxShadow: '0 0 0 2px rgba(40, 116, 240, 0.1)'
              }
            }}
          >
            <SearchIcon sx={{ color: '#999', fontSize: '1.2rem' }} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                border: 'none',
                backgroundColor: 'transparent',
                outline: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Roboto, sans-serif',
                color: '#212121'
              }}
              aria-label="Search products"
            />
          </Box>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ paddingY: 3 }}>
        {/* Error State */}
        {error && (
          <Box
            sx={{
              backgroundColor: '#fff3cd',
              border: '1px solid #ffc107',
              borderRadius: '4px',
              padding: '12px 16px',
              marginBottom: 3,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
            role="alert"
          >
            <Typography variant="body2" sx={{ color: '#856404' }}>
              {error}
            </Typography>
            <Button
              size="small"
              onClick={() => setError(null)}
              sx={{ color: '#856404' }}
            >
              Dismiss
            </Button>
          </Box>
        )}

        {/* Loading State - Skeleton Grid */}
        {loading && (
          <Grid container spacing={2}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <Grid item xs={6} sm={4} md={3} lg={2.4} key={item}>
                <Box sx={{
                  height: '400px',
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  overflow: 'hidden'
                }}>
                  <Skeleton variant="rectangular" width="100%" height={200} />
                  <Box sx={{ padding: 1.5 }}>
                    <Skeleton variant="text" width="80%" />
                    <Skeleton variant="text" width="60%" />
                    <Skeleton variant="rectangular" width="100%" height={30} sx={{ marginTop: 1 }} />
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Empty State */}
        {!loading && filteredProducts.length === 0 && (
          <Box
            sx={{
              textAlign: 'center',
              padding: '60px 20px',
              backgroundColor: 'white',
              borderRadius: '8px',
              border: '1px solid #eaeaea'
            }}
          >
            <SearchIcon sx={{ fontSize: '3rem', color: '#ccc', marginBottom: 2 }} />
            <Typography variant="h6" sx={{ color: '#666', marginBottom: 1 }}>
              {searchQuery ? 'No products found' : 'No products available'}
            </Typography>
            <Typography variant="body2" sx={{ color: '#999', marginBottom: 3 }}>
              {searchQuery
                ? `We couldn't find any products matching "${searchQuery}"`
                : 'Check back soon for new products!'}
            </Typography>
            {searchQuery && (
              <Button
                variant="contained"
                onClick={() => setSearchQuery('')}
                sx={{
                  backgroundColor: '#2874f0',
                  '&:hover': { backgroundColor: '#1e5db8' }
                }}
              >
                Clear Search
              </Button>
            )}
          </Box>
        )}

        {/* Products Grid */}
        {!loading && filteredProducts.length > 0 && (
          <Grid container spacing={2}>
            {filteredProducts.map(product => (
              <Grid item xs={6} sm={4} md={3} lg={2.4} key={product.id}>
                <ProductCard
                  product={product}
                  onAddCart={addToCart}
                  onBuyNow={buyNow}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Results Counter */}
        {!loading && filteredProducts.length > 0 && (
          <Box sx={{ marginTop: 3, textAlign: 'center' }}>
            <Typography variant="caption" sx={{ color: '#666' }}>
              Showing {filteredProducts.length} of {products.length} products
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default Home;
