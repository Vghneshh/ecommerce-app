import React, { useEffect } from 'react';
import { Dialog, Box, Avatar, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useNavigate } from 'react-router-dom';

function SuccessPopup({ message, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
      // Redirect based on stored role
      const role = sessionStorage.getItem('loginRole');
      if (role === 'admin') {
        navigate('/admin/dashboard');
      } else if (role === 'user') {
        navigate('/user/home');
      }
      // Clear the stored role
      sessionStorage.removeItem('loginRole');
    }, 2000); // Auto close after 2 seconds

    return () => clearTimeout(timer);
  }, [onClose, navigate]);

  return (
    <Dialog 
      open={true} 
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
          minWidth: '300px'
        }
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
          textAlign: 'center'
        }}
      >
        <Avatar
          sx={{
            width: 60,
            height: 60,
            backgroundColor: '#4caf50',
            marginBottom: '20px',
            animation: 'scaleIn 0.4s ease-in-out',
            '@keyframes scaleIn': {
              from: {
                transform: 'scale(0)'
              },
              to: {
                transform: 'scale(1)'
              }
            }
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 36, color: 'white' }} />
        </Avatar>
        <Typography 
          variant="body1" 
          sx={{ 
            fontSize: '18px', 
            color: '#333', 
            fontWeight: 500 
          }}
        >
          {message}
        </Typography>
      </Box>
    </Dialog>
  );
}

export default SuccessPopup;
