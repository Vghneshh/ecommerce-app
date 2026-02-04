import React, { useState, useEffect, useMemo } from 'react';
import API from '../../services/api';
import SuccessPopup from '../../Components/SuccessPopup';
import {
  Box,
  Container,
  Stack,
  Typography,
  Button,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  InputAdornment,
  Divider
} from '@mui/material';

function ManageProduct() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');

    const [formData, setFormData] = useState({
      name: '',
      description: '',
      price: '',
      stock: '',
      category_id: '',
      image_url: '',
      currency: 'INR'
    });

    useEffect(() => {
      fetchProducts();
      fetchCategories();
    }, []);

    const fetchProducts = async () => {
      try {
        const response = await API.get('/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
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

    const filteredProducts = useMemo(() => {
      return products.filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = categoryFilter === 'all' || String(p.category_id || '') === String(categoryFilter);
        return matchesSearch && matchesCategory;
      });
    }, [products, search, categoryFilter]);

    const handleInputChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if (editingProduct) {
          await API.put(`/products/${editingProduct.id}`, formData);
          setSuccessMessage('Product updated successfully');
        } else {
          await API.post('/products', formData);
          setSuccessMessage('Product created successfully');
        }
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 1800);
        handleCloseDialog();
        fetchProducts();
      } catch (error) {
        alert(error.response?.data?.message || 'Error saving product');
      }
    };

    const handleEdit = (product) => {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description || '',
        price: product.price,
        stock: product.stock,
        category_id: product.category_id || '',
        image_url: product.image_url || '',
        currency: product.currency || 'INR'
      });
      setDialogOpen(true);
    };

    const handleDelete = async (id) => {
      if (window.confirm('Delete this product?')) {
        try {
          await API.delete(`/products/${id}`);
          setSuccessMessage('Product deleted');
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 1500);
          fetchProducts();
        } catch (error) {
          alert(error.response?.data?.message || 'Error deleting product');
        }
      }
    };

    const handleCloseDialog = () => {
      setDialogOpen(false);
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        stock: '',
        category_id: '',
        image_url: '',
        currency: 'INR'
      });
    };

    return (
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {showSuccess && <SuccessPopup message={successMessage} onClose={() => setShowSuccess(false)} />}

        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'flex-start', sm: 'center' }} justifyContent="space-between" spacing={2} mb={3}>
          <Box>
            <Typography variant="h4" fontWeight={700} color="#2874f0">
              Manage Products
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create, edit, and organize your catalog.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} width={{ xs: '100%', sm: 'auto' }}>
            <TextField
              size="small"
              placeholder="Search products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ minWidth: 200, backgroundColor: 'white' }}
            />
            <TextField
              select
              size="small"
              label="Category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              sx={{ minWidth: 180, backgroundColor: 'white' }}
            >
              <MenuItem value="all">All</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
              ))}
            </TextField>
            <Button variant="contained" color="primary" onClick={() => setDialogOpen(true)} sx={{ textTransform: 'none' }}>
              + Add Product
            </Button>
          </Stack>
        </Stack>

        <Paper elevation={1} sx={{ overflow: 'hidden' }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f6f8fb' }}>
              <TableRow>
                <TableCell>Image</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Price</TableCell>
                <TableCell align="center">Stock</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    No products found. Add your first product!
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map((product) => (
                  <TableRow key={product.id} hover>
                    <TableCell>
                      <Avatar
                        variant="rounded"
                        src={product.image_url || ''}
                        alt={product.name}
                        onError={(e) => { e.target.style.display = 'none'; }}
                        sx={{ width: 52, height: 52, bgcolor: '#e0e0e0', fontSize: 12 }}
                      >
                        N/A
                      </Avatar>
                    </TableCell>
                    <TableCell sx={{ maxWidth: 240 }}>
                      <Typography fontWeight={600}>{product.name}</Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {product.description || 'No description'}
                      </Typography>
                    </TableCell>
                    <TableCell>{product.category_name || 'N/A'}</TableCell>
                    <TableCell align="right">₹{Number(product.price).toFixed(2)}</TableCell>
                    <TableCell align="center">
                      <Chip
                        label={product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        color={product.stock > 0 ? 'success' : 'error'}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button size="small" variant="outlined" onClick={() => handleEdit(product)} sx={{ textTransform: 'none' }}>
                          Edit
                        </Button>
                        <Button size="small" color="error" variant="outlined" onClick={() => handleDelete(product.id)} sx={{ textTransform: 'none' }}>
                          Delete
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Paper>

        <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</DialogTitle>
          <DialogContent dividers>
            <Stack component="form" onSubmit={handleSubmit} spacing={2}>
              <TextField
                label="Product Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                fullWidth
              />

              <TextField
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                fullWidth
                multiline
                minRows={3}
              />

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  label="Price"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  fullWidth
                  inputProps={{ min: 0, step: '0.01' }}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>
                  }}
                />
                <TextField
                  label="Stock"
                  name="stock"
                  type="number"
                  value={formData.stock}
                  onChange={handleInputChange}
                  fullWidth
                  inputProps={{ min: 0 }}
                />
              </Stack>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  select
                  label="Category"
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleInputChange}
                  fullWidth
                >
                  <MenuItem value="">Select Category</MenuItem>
                  {categories.map((cat) => (
                    <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
                  ))}
                </TextField>

                <TextField
                  select
                  label="Currency"
                  name="currency"
                  value={formData.currency}
                  onChange={handleInputChange}
                  fullWidth
                >
                  <MenuItem value="INR">INR</MenuItem>
                  <MenuItem value="USD">USD</MenuItem>
                </TextField>
              </Stack>

              <TextField
                label="Image URL"
                name="image_url"
                value={formData.image_url}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
                fullWidth
              />

              {formData.image_url && (
                <Box>
                  <Divider sx={{ mb: 1 }} />
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Preview
                  </Typography>
                  <Avatar
                    variant="rounded"
                    src={formData.image_url}
                    alt="Preview"
                    onError={(e) => { e.target.style.display = 'none'; }}
                    sx={{ width: 120, height: 120, borderRadius: 2, bgcolor: '#f0f0f0' }}
                  />
                </Box>
              )}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog} sx={{ textTransform: 'none' }}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained" sx={{ textTransform: 'none' }}>
              {editingProduct ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    );
  }

  export default ManageProduct;
