import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  TextField,
  InputAdornment,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Tabs,
  Tab
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import Home from './Home';
import About from './About';
import Cart from './Cart';
import Orders from './Orders';
import Checkout from './Checkout';

function UserDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  
  // Determine current tab based on route
  const getCurrentTab = () => {
    const path = location.pathname;
    if (path.includes('/home')) return 0;
    if (path.includes('/cart')) return 1;
    if (path.includes('/orders')) return 2;
    if (path.includes('/about')) return 3;
    return 0;
  };

  const handleTabChange = (event, newValue) => {
    const routes = ['/user/home', '/user/cart', '/user/orders', '/user/about'];
    navigate(routes[newValue]);
  };

  React.useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(count);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="sticky" sx={{ backgroundColor: '#2874f0', boxShadow: '0 2px 4px rgba(0,0,0,.08)' }}>
        <Toolbar sx={{ minHeight: { xs: '56px', sm: '64px' } }}>
          <Typography 
            variant="h5" 
            sx={{ 
              fontWeight: 700, 
              cursor: 'pointer',
              fontStyle: 'italic',
              color: 'white',
              marginRight: { xs: 1, sm: 3 },
              fontSize: { xs: '1.2rem', sm: '1.5rem' }
            }} 
            onClick={() => navigate('/user/home')}
          >
            Flipkart
          </Typography>
          
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 4 } }}>
            <Tabs
              value={getCurrentTab()}
              onChange={handleTabChange}
              sx={{
                '& .MuiTabs-indicator': {
                  backgroundColor: '#ff9f00',
                  height: '3px'
                },
                '& .MuiTab-root': {
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontWeight: 500,
                  fontSize: { xs: '0.75rem', sm: '0.9rem' },
                  minWidth: { xs: '60px', sm: '80px' },
                  padding: { xs: '6px 8px', sm: '6px 16px' },
                  textTransform: 'none',
                  '&.Mui-selected': {
                    color: 'white',
                    fontWeight: 600
                  }
                }
              }}
            >
              <Tab label="Home" />
              <Tab 
                label="Cart" 
                icon={
                  <Badge badgeContent={cartCount} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', minWidth: '16px', height: '16px' } }}>
                    <ShoppingCartIcon sx={{ fontSize: '1rem' }} />
                  </Badge>
                } 
                iconPosition="start"
                sx={{ display: 'flex', flexDirection: 'row', gap: 0.5 }}
              />
              <Tab label="Orders" sx={{ display: { xs: 'none', sm: 'flex' } }} />
              <Tab label="About" sx={{ display: { xs: 'none', sm: 'flex' } }} />
            </Tabs>
          </Box>

          <Box sx={{ display: 'flex', gap: { xs: 1, sm: 2 }, alignItems: 'center' }}>
            <Button
              color="inherit"
              startIcon={<AccountCircleIcon />}
              onClick={handleProfileClick}
              sx={{ 
                textTransform: 'none', 
                fontSize: '0.9rem',
                display: { xs: 'none', sm: 'flex' },
                fontWeight: 500
              }}
            >
              Profile
            </Button>

            <IconButton
              color="inherit"
              onClick={handleProfileClick}
              sx={{ display: { xs: 'flex', sm: 'none' } }}
            >
              <AccountCircleIcon />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleProfileClose}
            >
              <MenuItem onClick={() => { navigate('/user/orders'); handleProfileClose(); }}>My Orders</MenuItem>
              <MenuItem onClick={() => { navigate('/user/about'); handleProfileClose(); }}>About</MenuItem>
              <MenuItem onClick={() => { handleLogout(); handleProfileClose(); }}>
                <LogoutIcon sx={{ marginRight: 1, fontSize: '1.2rem' }} /> Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ flexGrow: 1, backgroundColor: '#f5f5f5', paddingY: 3 }}>
        <Container maxWidth="xl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </Container>
      </Box>
    </Box>
  );
}

export default UserDashboard;
