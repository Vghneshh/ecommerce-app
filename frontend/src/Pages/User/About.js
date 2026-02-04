import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Button,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SecurityIcon from '@mui/icons-material/Security';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';
import './About.css';

function About() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <LocalShippingIcon sx={{ fontSize: '3rem', color: '#2874f0' }} />,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping to your doorstep within 3-5 business days'
    },
    {
      icon: <SecurityIcon sx={{ fontSize: '3rem', color: '#27ae60' }} />,
      title: 'Secure Payment',
      description: 'Safe and encrypted payment processing with industry-standard security'
    },
    {
      icon: <CardGiftcardIcon sx={{ fontSize: '3rem', color: '#ff9f00' }} />,
      title: 'Quality Products',
      description: 'Curated selection of the best products from trusted brands'
    },
    {
      icon: <SupportAgentIcon sx={{ fontSize: '3rem', color: '#e74c3c' }} />,
      title: '24/7 Support',
      description: 'Round-the-clock customer assistance via email, chat, and phone'
    }
  ];

  const values = [
    { icon: <ThumbUpIcon />, title: 'Quality', text: 'We maintain highest standards' },
    { icon: <TrendingUpIcon />, title: 'Innovation', text: 'Continuously improving our services' },
    { icon: <EmojiPeopleIcon />, title: 'Customer First', text: 'Your satisfaction is our priority' }
  ];

  return (
    <Box sx={{ width: '100%', backgroundColor: '#f1f3f6', paddingY: 4 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Paper
          elevation={0}
          sx={{
            background: 'linear-gradient(135deg, #2874f0 0%, #1e5db8 100%)',
            color: 'white',
            padding: { xs: '40px 20px', sm: '60px 40px' },
            borderRadius: '12px',
            marginBottom: 4,
            textAlign: 'center'
          }}
        >
          <Typography variant="h3" sx={{ fontWeight: 700, marginBottom: 1 }}>
            About Flipkart Clone
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 400, opacity: 0.95 }}>
            Your trusted destination for quality products and exceptional service
          </Typography>
        </Paper>

        {/* Our Story Section */}
        <Grid container spacing={4} sx={{ marginBottom: 6 }}>
          <Grid item xs={12}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#2874f0', marginBottom: 2 }}>
              Our Story
            </Typography>
            <Paper elevation={0} sx={{ padding: 3, backgroundColor: 'white', borderLeft: '4px solid #2874f0' }}>
              <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#555', fontSize: '1.05rem' }}>
                Welcome to our E-Commerce store! Founded with a mission to revolutionize online shopping, 
                we are dedicated to providing you with the best shopping experience. We offer a wide range 
                of quality products at competitive prices, from electronics to home essentials. Our commitment 
                is to make online shopping easy, secure, and enjoyable for everyone, with a focus on customer 
                satisfaction and continuous improvement.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Why Choose Us Section */}
        <Box sx={{ marginBottom: 6 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#2874f0', marginBottom: 3, textAlign: 'center' }}>
            Why Choose Us?
          </Typography>
          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: 3,
                    boxShadow: '0 2px 8px rgba(0,0,0,.08)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 8px 20px rgba(0,0,0,.12)',
                      transform: 'translateY(-4px)'
                    }
                  }}
                >
                  <Box sx={{ marginBottom: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, marginBottom: 1, color: '#212121' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Our Values Section */}
        <Grid container spacing={4} sx={{ marginBottom: 6 }}>
          <Grid item xs={12}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#2874f0', marginBottom: 3 }}>
              Our Core Values
            </Typography>
            <Grid container spacing={3}>
              {values.map((value, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Paper elevation={0} sx={{ padding: 3, backgroundColor: 'white', transition: 'all 0.3s ease', '&:hover': { boxShadow: '0 4px 12px rgba(40, 116, 240, 0.1)' } }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Box sx={{ color: '#2874f0', marginTop: 0.5 }}>
                        {value.icon}
                      </Box>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, marginBottom: 0.5 }}>
                          {value.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          {value.text}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        {/* Contact Section */}
        <Paper elevation={0} sx={{ padding: 4, backgroundColor: 'white', borderRadius: '12px', marginBottom: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#2874f0', marginBottom: 3 }}>
            Get In Touch
          </Typography>
          <List>
            <ListItem sx={{ paddingX: 0, marginBottom: 2 }}>
              <ListItemIcon sx={{ minWidth: 40, color: '#2874f0' }}>
                <EmailIcon />
              </ListItemIcon>
              <ListItemText
                primary="Email"
                secondary="support@flipkartclone.com"
                primaryTypographyProps={{ fontWeight: 600 }}
              />
            </ListItem>
            <ListItem sx={{ paddingX: 0, marginBottom: 2 }}>
              <ListItemIcon sx={{ minWidth: 40, color: '#2874f0' }}>
                <PhoneIcon />
              </ListItemIcon>
              <ListItemText
                primary="Phone"
                secondary="+1 (555) 123-4567"
                primaryTypographyProps={{ fontWeight: 600 }}
              />
            </ListItem>
            <ListItem sx={{ paddingX: 0 }}>
              <ListItemIcon sx={{ minWidth: 40, color: '#2874f0' }}>
                <LocationOnIcon />
              </ListItemIcon>
              <ListItemText
                primary="Address"
                secondary="123 E-Commerce Street, Shopping City, SC 12345"
                primaryTypographyProps={{ fontWeight: 600 }}
              />
            </ListItem>
          </List>
        </Paper>

        {/* Commitment Section */}
        <Paper
          elevation={0}
          sx={{
            background: 'linear-gradient(135deg, #f1f3f6 0%, #ffffff 100%)',
            border: '2px solid #2874f0',
            padding: 4,
            borderRadius: '12px',
            textAlign: 'center'
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#2874f0', marginBottom: 2 }}>
            Our Commitment
          </Typography>
          <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8, marginBottom: 3 }}>
            We are committed to your satisfaction and continuous improvement. Your feedback helps us serve 
            you better. Shop with confidence knowing that we stand behind every product we sell and prioritize 
            your shopping experience above all else.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/user/home')}
            sx={{
              backgroundColor: '#2874f0',
              color: 'white',
              fontWeight: 600,
              padding: '12px 40px',
              textTransform: 'none',
              fontSize: '1rem',
              cursor: 'pointer',
              '&:hover': {
                backgroundColor: '#1e5db8',
                boxShadow: '0 4px 12px rgba(40, 116, 240, 0.3)'
              }
            }}
          >
            Start Shopping
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}

export default About;
