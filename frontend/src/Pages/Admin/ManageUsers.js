import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import {
  Box,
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'user' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await API.get('/users');
      setUsers(response.data || []);
    } catch (error) {
      // Fallback sample data
      const sampleUsers = [
        { id: 1, name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'user', created_at: '2024-01-15' },
        { id: 2, name: 'Priya Singh', email: 'priya@example.com', role: 'user', created_at: '2024-01-20' },
        { id: 3, name: 'Amit Patel', email: 'amit@example.com', role: 'admin', created_at: '2024-01-10' },
        { id: 4, name: 'Neha Gupta', email: 'neha@example.com', role: 'user', created_at: '2024-01-25' },
        { id: 5, name: 'Vikram Sharma', email: 'vikram@example.com', role: 'user', created_at: '2024-02-01' }
      ];
      setUsers(sampleUsers);
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await API.delete(`/users/${userId}`);
        fetchUsers();
      } catch (error) {
        setUsers(users.filter(u => u.id !== userId));
      }
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email, role: user.role });
    setOpenDialog(true);
  };

  const handleSave = async () => {
    try {
      if (editingUser) {
        await API.put(`/users/${editingUser.id}`, formData);
      }
      setOpenDialog(false);
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      alert('Error saving user');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ paddingY: 3 }}>
      <Typography variant="h4" sx={{ marginBottom: 3, fontWeight: 700, color: '#2874f0' }}>
        Manage Users
      </Typography>

      <TableContainer component={Paper} sx={{ boxShadow: '0 2px 8px rgba(0,0,0,.1)' }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f1f3f6' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Role</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Joined</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} sx={{ '&:hover': { backgroundColor: '#f8f9fb' } }}>
                <TableCell>{user.id}</TableCell>
                <TableCell sx={{ fontWeight: 500 }}>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Chip
                    label={user.role}
                    color={user.role === 'admin' ? 'error' : 'default'}
                    size="small"
                    sx={{ backgroundColor: user.role === 'admin' ? '#ff9f00' : '#e0e0e0', color: user.role === 'admin' ? 'white' : '#333' }}
                  />
                </TableCell>
                <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
                <TableCell align="right">
                  <Button
                    startIcon={<EditIcon />}
                    size="small"
                    onClick={() => handleEdit(user)}
                    sx={{ color: '#2874f0', marginRight: 1 }}
                  >
                    Edit
                  </Button>
                  <Button
                    startIcon={<DeleteIcon />}
                    size="small"
                    onClick={() => handleDelete(user.id)}
                    sx={{ color: '#e74c3c' }}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent sx={{ paddingTop: 2 }}>
          <TextField
            fullWidth
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            margin="normal"
          />
          <FormControl fullWidth margin="normal">
            <InputLabel>Role</InputLabel>
            <Select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              label="Role"
            >
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" sx={{ backgroundColor: '#2874f0' }}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default ManageUsers;
