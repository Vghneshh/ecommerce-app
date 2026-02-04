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
  TextField
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

function ManageCategory() {
  const [categories, setCategories] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await API.get('/categories');
      setCategories(response.data || []);
    } catch (error) {
      // Fallback sample data
      const sampleCategories = [
        { id: 1, name: 'Electronics', description: 'Electronic devices and accessories', created_at: '2024-01-10' },
        { id: 2, name: 'Fashion', description: 'Clothing, shoes and fashion items', created_at: '2024-01-15' },
        { id: 3, name: 'Home & Kitchen', description: 'Home appliances and kitchen tools', created_at: '2024-01-20' },
        { id: 4, name: 'Sports', description: 'Sports equipment and outdoor gear', created_at: '2024-01-25' },
        { id: 5, name: 'Books', description: 'Educational and recreational books', created_at: '2024-02-01' }
      ];
      setCategories(sampleCategories);
    }
  };

  const handleDelete = async (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await API.delete(`/categories/${categoryId}`);
        fetchCategories();
      } catch (error) {
        setCategories(categories.filter(c => c.id !== categoryId));
      }
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({ name: category.name, description: category.description });
    setOpenDialog(true);
  };

  const handleAddNew = () => {
    setEditingCategory(null);
    setFormData({ name: '', description: '' });
    setOpenDialog(true);
  };

  const handleSave = async () => {
    try {
      if (editingCategory) {
        await API.put(`/categories/${editingCategory.id}`, formData);
      } else {
        await API.post('/categories', formData);
      }
      setOpenDialog(false);
      setEditingCategory(null);
      fetchCategories();
    } catch (error) {
      alert('Error saving category');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ paddingY: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#2874f0' }}>
          Manage Categories
        </Typography>
        <Button
          startIcon={<AddIcon />}
          variant="contained"
          onClick={handleAddNew}
          sx={{ backgroundColor: '#ff9f00', '&:hover': { backgroundColor: '#e68a00' } }}
        >
          Add New
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ boxShadow: '0 2px 8px rgba(0,0,0,.1)' }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f1f3f6' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Category Name</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Description</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }}>Created</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#2874f0' }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id} sx={{ '&:hover': { backgroundColor: '#f8f9fb' } }}>
                <TableCell>{category.id}</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#2874f0' }}>{category.name}</TableCell>
                <TableCell>{category.description}</TableCell>
                <TableCell>{new Date(category.created_at).toLocaleDateString()}</TableCell>
                <TableCell align="right">
                  <Button
                    startIcon={<EditIcon />}
                    size="small"
                    onClick={() => handleEdit(category)}
                    sx={{ color: '#2874f0', marginRight: 1 }}
                  >
                    Edit
                  </Button>
                  <Button
                    startIcon={<DeleteIcon />}
                    size="small"
                    onClick={() => handleDelete(category.id)}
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
        <DialogTitle>{editingCategory ? 'Edit Category' : 'Add New Category'}</DialogTitle>
        <DialogContent sx={{ paddingTop: 2 }}>
          <TextField
            fullWidth
            label="Category Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            margin="normal"
          />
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

export default ManageCategory;
