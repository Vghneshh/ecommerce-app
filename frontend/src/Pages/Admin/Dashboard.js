import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { Box, Grid, Card, CardContent, Typography, Container } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

function Dashboard() {
  const [stats, setStats] = useState([
    { title: 'Total Users', value: '0', icon: PeopleIcon, color: '#2874f0' },
    { title: 'Total Products', value: '0', icon: BarChartIcon, color: '#27ae60' },
    { title: 'Total Orders', value: '0', icon: ShoppingCartIcon, color: '#ff9f00' },
    { title: 'Revenue', value: '₹0', icon: AttachMoneyIcon, color: '#e74c3c' },
  ]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const usersRes = await API.get('/users');
      const productsRes = await API.get('/products');
      const ordersRes = await API.get('/orders');

      const users = usersRes.data || [];
      const products = productsRes.data || [];
      const orders = ordersRes.data || [];

      const revenue = orders.reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0);

      setStats([
        { title: 'Total Users', value: users.length.toString(), icon: PeopleIcon, color: '#2874f0' },
        { title: 'Total Products', value: products.length.toString(), icon: BarChartIcon, color: '#27ae60' },
        { title: 'Total Orders', value: orders.length.toString(), icon: ShoppingCartIcon, color: '#ff9f00' },
        { title: 'Revenue', value: '₹' + Number(revenue).toFixed(0), icon: AttachMoneyIcon, color: '#e74c3c' },
      ]);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Use sample data as fallback
      setStats([
        { title: 'Total Users', value: '0', icon: PeopleIcon, color: '#2874f0' },
        { title: 'Total Products', value: '0', icon: BarChartIcon, color: '#27ae60' },
        { title: 'Total Orders', value: '0', icon: ShoppingCartIcon, color: '#ff9f00' },
        { title: 'Revenue', value: '₹0', icon: AttachMoneyIcon, color: '#e74c3c' },
      ]);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ paddingY: 3 }}>
      <Typography variant="h4" sx={{ marginBottom: 3, fontWeight: 700, color: '#2874f0' }}>
        Dashboard
      </Typography>
      <Grid container spacing={3}>
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  background: `linear-gradient(135deg, ${stat.color} 0%, rgba(40, 116, 240, 0.05) 100%)`,
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)'
                  }
                }}
              >
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, marginTop: 1 }}>
                      {stat.value}
                    </Typography>
                  </Box>
                  <IconComponent sx={{ fontSize: 50, opacity: 0.25 }} />
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}

export default Dashboard;
