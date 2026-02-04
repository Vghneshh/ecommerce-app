import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import SuccessPopup from '../Components/SuccessPopup';
import {
  Container,
  Box,
  TextField,
  Button,
  MenuItem,
  Select,
  FormControl,
  FormLabel,
  Typography,
  Alert,
  CircularProgress
} from '@mui/material';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:3003/register', { name, email, password, role });
      
      // Show success popup
      setShowSuccess(true);

      // After popup closes (2 seconds), send user to login page to sign in
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Registration failed. Please try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <Box
          sx={{
            background: 'white',
            padding: '50px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            width: '100%',
            maxWidth: '400px'
          }}
        >
          <Typography 
            variant="h4" 
            sx={{
              textAlign: 'center',
              color: '#2c3e50',
              marginBottom: '35px',
              fontWeight: 600,
              letterSpacing: '-0.5px'
            }}
          >
            Register
          </Typography>

          {showSuccess && <SuccessPopup message="Registered Successfully!" onClose={() => setShowSuccess(false)} />}
          
          {error && (
            <Alert severity="error" sx={{ marginBottom: '20px' }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter your name"
              margin="normal"
              variant="outlined"
              sx={{ marginBottom: '22px' }}
            />

            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              margin="normal"
              variant="outlined"
              sx={{ marginBottom: '22px' }}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              margin="normal"
              variant="outlined"
              sx={{ marginBottom: '22px' }}
            />

            <FormControl fullWidth sx={{ marginBottom: '22px' }}>
              <FormLabel sx={{ marginBottom: '8px', color: '#34495e', fontWeight: 500, fontSize: '13px' }}>
                Register As
              </FormLabel>
              <Select
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <MenuItem value="user">User</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </Select>
            </FormControl>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                padding: '12px',
                backgroundColor: '#2c3e50',
                color: 'white',
                fontSize: '14px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginTop: '10px',
                '&:hover': {
                  backgroundColor: '#1a252f'
                },
                '&:active': {
                  backgroundColor: '#0f1419'
                },
                '&:disabled': {
                  backgroundColor: '#bdc3c7',
                  color: 'white'
                }
              }}
            >
              {loading ? (
                <CircularProgress size={20} sx={{ color: 'white', marginRight: '10px' }} />
              ) : null}
              {loading ? 'Registering...' : 'Register'}
            </Button>
          </Box>

          <Box sx={{ textAlign: 'center', marginTop: '25px', fontSize: '13px', lineHeight: 1.6 }}>
            <Typography variant="body2" sx={{ color: '#7f8c8d' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#2c3e50', textDecoration: 'none', fontWeight: 600, cursor: 'pointer' }}>
                Login
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

export default Register;
