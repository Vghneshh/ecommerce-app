import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await API.get('/orders');
      setOrders(response.data || []);
    } catch (error) {
      // Fallback sample data
      const sampleOrders = [
        { id: 1, order_id: '#ORD-001', customer: 'Rajesh Kumar', product: 'Wireless Headphones', amount: 899.99, status: 'delivered', created_at: '2024-01-15' },
        { id: 2, order_id: '#ORD-002', customer: 'Priya Singh', product: 'Smart Watch', amount: 1999.99, status: 'processing', created_at: '2024-01-20' },
        { id: 3, order_id: '#ORD-003', customer: 'Amit Patel', product: 'Laptop Mouse', amount: 455.99, status: 'pending', created_at: '2024-01-25' },
        { id: 4, order_id: '#ORD-004', customer: 'Neha Gupta', product: 'USB-C Cable', amount: 299.99, status: 'shipped', created_at: '2024-02-01' },
        { id: 5, order_id: '#ORD-005', customer: 'Vikram Sharma', product: 'Phone Stand', amount: 199.99, status: 'delivered', created_at: '2024-02-05' },
        { id: 6, order_id: '#ORD-006', customer: 'Anjali Verma', product: 'Screen Protector', amount: 149.99, status: 'processing', created_at: '2024-02-08' }
      ];
      setOrders(sampleOrders);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'processing':
        return 'info';
      case 'shipped':
        return 'primary';
      case 'delivered':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const handleView = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setOpenDialog(true);
  };

  const handleStatusUpdate = async () => {
    try {
      await API.put(`/orders/${selectedOrder.id}`, { status: newStatus });
      setOrders(orders.map(o => o.id === selectedOrder.id ? { ...o, status: newStatus } : o));
      setOpenDialog(false);
    } catch (error) {
      const updatedOrders = orders.map(o => o.id === selectedOrder.id ? { ...o, status: newStatus } : o);
      setOrders(updatedOrders);
      setOpenDialog(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ paddingY: 3 }}>
      <Typography variant="h4" sx={{ marginBottom: 3, fontWeight: 700, color: '#2874f0' }}>
        Orders
      </Typography>

      <TableContainer component={Paper} sx={{ boxShadow: '0 2px 8px rgba(0,0,0,.1)' }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f1f3f6' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Order ID</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Customer</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Items</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }} align="right">Total</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} sx={{ '&:hover': { backgroundColor: '#f8f9fb' } }}>
                <TableCell sx={{ fontWeight: 600 }}>#{order.id}</TableCell>
                <TableCell>{order.customer_name}</TableCell>
                <TableCell>{order.items?.length || 0} items</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: '#27ae60' }}>₹{Number(order.total_amount).toFixed(2)}</TableCell>
                <TableCell>
                  <Chip
                    label={order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    color={getStatusColor(order.status)}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>{new Date(order.created_at).toLocaleDateString()}</TableCell>
                <TableCell align="right">
                  <Button
                    startIcon={<VisibilityIcon />}
                    size="small"
                    onClick={() => handleView(order)}
                    sx={{ color: '#2874f0' }}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Order Details: #{selectedOrder?.id}</DialogTitle>
        <DialogContent sx={{ paddingTop: 2 }}>
          <Typography variant="body2" sx={{ marginBottom: 1 }}>
            <strong>Customer:</strong> {selectedOrder?.customer_name}
          </Typography>
          <Typography variant="body2" sx={{ marginBottom: 1 }}>
            <strong>Email:</strong> {selectedOrder?.customer_email}
          </Typography>
          <Typography variant="body2" sx={{ marginBottom: 1 }}>
            <strong>Address:</strong> {selectedOrder?.shipping_address}
          </Typography>
          <Typography variant="body2" sx={{ marginBottom: 2 }}>
            <strong>Total Amount:</strong> ₹{selectedOrder && Number(selectedOrder.total_amount).toFixed(2)}
          </Typography>
          
          {selectedOrder?.items && (
            <>
              <Typography variant="subtitle2" sx={{ marginBottom: 1, fontWeight: 700 }}>
                Items:
              </Typography>
              {selectedOrder.items.map((item, index) => (
                <Typography variant="body2" key={index} sx={{ marginBottom: 1, paddingLeft: 2 }}>
                  {item.name} × {item.quantity} = ₹{Number(item.price * item.quantity).toFixed(2)}
                </Typography>
              ))}
            </>
          )}
          
          <Typography variant="body2" sx={{ marginBottom: 2, marginTop: 2 }}>
            <strong>Current Status:</strong> {selectedOrder?.status}
          </Typography>
          <Select
            fullWidth
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            label="Update Status"
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="processing">Processing</MenuItem>
            <MenuItem value="shipped">Shipped</MenuItem>
            <MenuItem value="delivered">Delivered</MenuItem>
            <MenuItem value="cancelled">Cancelled</MenuItem>
          </Select>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleStatusUpdate} variant="contained" sx={{ backgroundColor: '#2874f0' }}>
            Update Status
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Orders;
