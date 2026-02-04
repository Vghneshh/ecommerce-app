import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';
import {
  Container,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  FormLabel,
  Typography,
  Paper
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SearchIcon from '@mui/icons-material/Search';

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/250?text=No+Image';

function Store() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchTerm, selectedCategory, products]);

  const fetchProducts = async () => {
    try {
      const response = await API.get('/products');
      const fetched = response.data || [];
      // If backend has no products yet, show sample items so the page isn’t empty
      if (fetched.length === 0) {
        const sampleProducts = [
          { id: 1, name: 'Sample Product A', price: 29.99, category_name: 'Sample', image_url: PLACEHOLDER_IMAGE, description: 'Sample description A' },
          { id: 2, name: 'Sample Product B', price: 49.99, category_name: 'Sample', image_url: PLACEHOLDER_IMAGE, description: 'Sample description B' },
        ];
        setProducts(sampleProducts);
        setFilteredProducts(sampleProducts);
        return;
      }
      setProducts(fetched);
      setFilteredProducts(fetched);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback so page still renders if backend is down
      const sampleProducts = [
        { id: 1, name: 'Sample Product', price: 19.99, category_name: 'Sample', image_url: PLACEHOLDER_IMAGE, description: 'Sample description' }
      ];
      setProducts(sampleProducts);
      setFilteredProducts(sampleProducts);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await API.get('/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => String(product.category_id) === String(selectedCategory));
    }

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const addToCart = (product) => {
    const normalized = {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image_url: product.image_url,
      description: product.description,
      category_id: product.category_id,
      category_name: product.category_name
    };

    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProductIndex = existingCart.findIndex(item => item.id === normalized.id);
    
    if (existingProductIndex !== -1) {
      existingCart[existingProductIndex].quantity += 1;
    } else {
      existingCart.push({ ...normalized, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    alert('Product added to cart!');
  };

  const buyNow = (product) => {
    const normalized = {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image_url: product.image_url,
      description: product.description,
      category_id: product.category_id,
      category_name: product.category_name
    };

    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProductIndex = existingCart.findIndex(item => item.id === normalized.id);
    
    if (existingProductIndex !== -1) {
      existingCart[existingProductIndex].quantity += 1;
    } else {
      existingCart.push({ ...normalized, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    navigate('/user/checkout');
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Container maxWidth="xl">
        <Typography variant="h3" sx={{ marginY: 3, fontWeight: 700, color: '#2c3e50' }}>
          Our Store
        </Typography>

        <Box sx={{ marginBottom: 4, display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
          <TextField
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            variant="outlined"
            fullWidth
            InputProps={{
              startAdornment: <SearchIcon sx={{ marginRight: 1 }} />,
            }}
            sx={{ flex: 1 }}
          />
          
          <FormControl sx={{ minWidth: 200 }}>
            <FormLabel sx={{ marginBottom: '8px', color: '#34495e', fontWeight: 500, fontSize: '13px' }}>
              Category
            </FormLabel>
            <Select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <MenuItem value="all">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {filteredProducts.length > 0 ? (
          <Grid container spacing={2} sx={{ paddingY: 2 }}>
            {filteredProducts.map(product => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '12px',
                    boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)'
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="250"
                    image={product.image_url || product.image || PLACEHOLDER_IMAGE}
                    alt={product.name}
                    onError={(e) => { e.target.onerror = null; e.target.src = PLACEHOLDER_IMAGE; }}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="caption" sx={{ color: '#7f8c8d', fontWeight: 600 }}>
                      {product.category_name || 'Uncategorized'}
                    </Typography>
                    <Typography gutterBottom variant="h6" sx={{ color: '#2c3e50', fontWeight: 600 }}>
                      {product.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#7f8c8d', marginBottom: 1 }}>
                      {product.description}
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#27ae60', fontWeight: 700, marginTop: 1 }}>
                      ₹{Number(product.price).toFixed(2)}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ gap: '0.75rem' }}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<ShoppingCartIcon />}
                      onClick={() => addToCart(product)}
                      sx={{
                        backgroundColor: '#3498db',
                        '&:hover': {
                          backgroundColor: '#2980b9'
                        }
                      }}
                    >
                      Add to Cart
                    </Button>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<LocalShippingIcon />}
                      onClick={() => buyNow(product)}
                      sx={{
                        backgroundColor: '#27ae60',
                        '&:hover': {
                          backgroundColor: '#229954'
                        }
                      }}
                    >
                      Buy Now
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', padding: '3rem' }}>
            <Typography variant="h6" sx={{ color: '#7f8c8d' }}>
              No products found
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default Store;
