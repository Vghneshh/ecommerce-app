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

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:3003/login', { email, password });
      const role = response.data.role;
      
      // Store token and role in localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('userRole', role);
      localStorage.setItem('userId', response.data.userId);
      
      // Show success popup
      setShowSuccess(true);
      
      // Store role for redirect
      sessionStorage.setItem('loginRole', role);
    } catch (error) {
      setError('Invalid credentials');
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
            Login
          </Typography>

          {showSuccess && <SuccessPopup message="Login Successful!" onClose={() => setShowSuccess(false)} />}
          
          {error && (
            <Alert severity="error" sx={{ marginBottom: '20px' }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleLogin}>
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
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </Box>

          <Box sx={{ textAlign: 'center', marginTop: '25px', fontSize: '13px', lineHeight: 1.6 }}>
            <Typography variant="body2" sx={{ color: '#7f8c8d' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: '#2c3e50', textDecoration: 'none', fontWeight: 600, cursor: 'pointer' }}>
                Click here to register
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

export default Login;
