import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Card,
  CardMedia,
  CardContent,
  Button,
  TextField,
  Typography,
  Paper,
  Grid,
  IconButton,
  Divider,
  Stack
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/120?text=No+Image';

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    calculateTotal();
  }, [cartItems]);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(savedCart);
  };

  const calculateTotal = () => {
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotal(totalAmount);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    const updatedCart = cartItems.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );
    
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (productId) => {
    const updatedCart = cartItems.filter(item => item.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear the cart?')) {
      setCartItems([]);
      localStorage.setItem('cart', JSON.stringify([]));
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    navigate('/user/checkout');
  };

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', backgroundColor: '#f5f5f5', paddingY: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, color: '#2c3e50' }}>
            Shopping Cart
          </Typography>
          {cartItems.length > 0 && (
            <Button
              variant="outlined"
              color="error"
              onClick={clearCart}
            >
              Clear Cart
            </Button>
          )}
        </Box>

        {cartItems.length === 0 ? (
          <Paper
            elevation={2}
            sx={{
              textAlign: 'center',
              padding: '4rem 2rem',
              borderRadius: '12px'
            }}
          >
            <ShoppingCartIcon sx={{ fontSize: 80, color: '#bdc3c7', marginBottom: 2 }} />
            <Typography variant="h4" sx={{ color: '#2c3e50', marginBottom: 1 }}>
              Your cart is empty
            </Typography>
            <Typography variant="body1" sx={{ color: '#7f8c8d', marginBottom: 3 }}>
              Add some products to get started!
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/user/home')}
              sx={{ backgroundColor: '#3498db', '&:hover': { backgroundColor: '#2980b9' } }}
            >
              Continue Shopping
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Stack spacing={2}>
                {cartItems.map(item => (
                  <Card key={item.id} sx={{ display: 'flex', padding: 2 }}>
                    <CardMedia
                      component="img"
                      sx={{ width: 120, height: 120, objectFit: 'cover', borderRadius: '8px' }}
                      image={item.image_url || item.image || PLACEHOLDER_IMAGE}
                      alt={item.name}
                      onError={(e) => { e.target.onerror = null; e.target.src = PLACEHOLDER_IMAGE; }}
                    />
                    <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h6" sx={{ color: '#2c3e50', fontWeight: 600 }}>
                          {item.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#27ae60', fontWeight: 700, marginTop: 0.5 }}>
                          INR {Number(item.price).toFixed(2)}
                        </Typography>
                      </Box>
                    </CardContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px' }}>
                        <IconButton
                          size="small"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <TextField
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                          min="1"
                          inputProps={{ style: { textAlign: 'center', width: '40px' } }}
                          variant="standard"
                          InputProps={{ disableUnderline: true }}
                        />
                        <IconButton
                          size="small"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </Typography>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => removeItem(item.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Card>
                ))}
              </Stack>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper elevation={2} sx={{ padding: 3, borderRadius: '12px', backgroundColor: 'white' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, marginBottom: 2, color: '#2c3e50' }}>
                  Order Summary
                </Typography>
                <Stack spacing={1.5} sx={{ marginBottom: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Subtotal:</Typography>
                    <Typography>INR {total.toFixed(2)}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Shipping:</Typography>
                    <Typography>INR 10.00</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Tax:</Typography>
                    <Typography>INR {(total * 0.1).toFixed(2)}</Typography>
                  </Box>
                </Stack>
                <Divider sx={{ marginBottom: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Total:</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#27ae60' }}>
                    INR {(total + 10 + total * 0.1).toFixed(2)}
                  </Typography>
                </Box>
                <Stack spacing={2}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleCheckout}
                    sx={{ backgroundColor: '#27ae60', '&:hover': { backgroundColor: '#229954' } }}
                  >
                    Proceed to Checkout
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => navigate('/user/home')}
                  >
                    Continue Shopping
                  </Button>
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default Cart;
