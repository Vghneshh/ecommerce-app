import React, { useState } from 'react';
import { useNavigate, Routes, Route } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Button,
  Typography,
  AppBar,
  Toolbar,
  Container,
  CssBaseline
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import Dashboard from './Dashboard';
import ManageUsers from './ManageUsers';
import ManageCategory from './ManageCategory';
import ManageProduct from './ManageProduct';
import Orders from './Orders';

const DRAWER_WIDTH = 240;

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const navigate = useNavigate();

  const handleLogout = () => {
    // Add logout logic here
    console.log('Logging out...');
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', path: '/admin/dashboard' },
    { id: 'users', label: 'Manage Users', path: '/admin/manage-users' },
    { id: 'category', label: 'Manage Category', path: '/admin/manage-category' },
    { id: 'product', label: 'Manage Product', path: '/admin/manage-product' },
    { id: 'orders', label: 'Orders', path: '/admin/orders' },
  ];

  const handleMenuClick = (item) => {
    setActiveMenu(item.id);
    navigate(item.path);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${DRAWER_WIDTH}px)`,
          ml: `${DRAWER_WIDTH}px`,
          backgroundColor: '#2c3e50'
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Admin Panel
          </Typography>
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{ textTransform: 'none', fontSize: '1rem' }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: '#34495e',
            color: 'white'
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Box sx={{ padding: 2, textAlign: 'center', borderBottom: '1px solid #2c3e50' }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
            E-Commerce
          </Typography>
        </Box>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton
                selected={activeMenu === item.id}
                onClick={() => handleMenuClick(item)}
                sx={{
                  backgroundColor: activeMenu === item.id ? '#2c3e50' : 'transparent',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: '#2c3e50'
                  },
                  '&.Mui-selected': {
                    backgroundColor: '#2c3e50',
                    '&:hover': {
                      backgroundColor: '#1a252f'
                    }
                  }
                }}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          padding: 3,
          marginTop: 8,
          backgroundColor: '#f5f5f5',
          minHeight: '100vh'
        }}
      >
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="manage-users" element={<ManageUsers />} />
          <Route path="manage-category" element={<ManageCategory />} />
          <Route path="manage-product" element={<ManageProduct />} />
          <Route path="orders" element={<Orders />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default AdminDashboard;
