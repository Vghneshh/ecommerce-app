import React, { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Box,
  Button,
  Typography,
  Rating,
  Chip
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import './ProductCard.css';

function ProductCard({ product, onAddCart, onBuyNow }) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddCart = () => {
    onAddCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleImageLoad = () => {
    setIsImageLoading(false);
  };

  const handleImageError = () => {
    setIsImageLoading(false);
    setImageError(true);
  };

  const isNewProduct = product.id <= 5; // Example: first 5 products are new
  const inStock = product.stock !== 0; // Assuming stock property exists or default true
  const discount = Math.floor(Math.random() * 20) + 5; // Random discount 5-25%
  const originalPrice = Math.round(product.price / (1 - discount / 100));

  return (
    <Card
      className={`product-card ${addedToCart ? 'added-to-cart' : ''}`}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '8px',
        backgroundColor: 'white',
        boxShadow: '0 1px 3px rgba(0,0,0,.08)',
        transition: 'all 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        border: '1px solid #eaeaea',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          boxShadow: '0 8px 20px rgba(0,0,0,.15)',
          transform: 'translateY(-4px)',
          borderColor: '#2874f0'
        }
      }}
      role="article"
      aria-label={`Product: ${product.name}`}
    >
      {/* New Badge */}
      {isNewProduct && (
        <Chip
          label="New"
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 10,
            backgroundColor: '#ff9f00',
            color: 'white',
            fontWeight: 600,
            fontSize: '0.7rem'
          }}
        />
      )}

      {/* Discount Badge */}
      {discount > 0 && (
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            backgroundColor: '#e74c3c',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '0.75rem',
            fontWeight: 700,
            zIndex: 10
          }}
        >
          -{discount}%
        </Box>
      )}

      {/* Image Container */}
      <Box
        className="product-image-container"
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: 200,
          padding: 2,
          backgroundColor: '#f8f9fb',
          position: 'relative',
          overflow: 'hidden',
          '&:hover .product-image': {
            transform: 'scale(1.08)',
          }
        }}
      >
        {isImageLoading && !imageError && (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              backgroundColor: '#e8eef5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'pulse 1.5s ease-in-out infinite'
            }}
          >
            <Typography variant="caption" sx={{ color: '#999' }}>
              Loading...
            </Typography>
          </Box>
        )}

        {imageError ? (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#f0f0f0'
            }}
          >
            <Typography variant="caption" sx={{ color: '#999' }}>
              Image not available
            </Typography>
          </Box>
        ) : (
          <CardMedia
            className="product-image"
            component="img"
            image={product.image_url || product.image || 'https://via.placeholder.com/250'}
            alt={product.name}
            onLoad={handleImageLoad}
            onError={handleImageError}
            sx={{
              maxHeight: '100%',
              maxWidth: '100%',
              objectFit: 'contain',
              transition: 'transform 0.3s ease',
              display: isImageLoading ? 'none' : 'block'
            }}
          />
        )}

        {!inStock && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 5
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: 'white',
                fontWeight: 700,
                textAlign: 'center',
                textTransform: 'uppercase'
              }}
            >
              Out of Stock
            </Typography>
          </Box>
        )}
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, padding: '12px !important' }}>
        {/* Product Name */}
        <Typography
          className="product-name"
          variant="body2"
          sx={{
            color: '#212121',
            fontWeight: 600,
            fontSize: '0.9rem',
            marginBottom: 0.75,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            lineHeight: 1.3,
            minHeight: '2.6em'
          }}
        >
          {product.name}
        </Typography>

        {/* Rating */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, marginBottom: 0.75 }}>
          <Rating
            value={4}
            readOnly
            size="small"
            sx={{
              '& .MuiRating-icon': {
                fontSize: '1rem'
              }
            }}
          />
          <Typography variant="caption" sx={{ color: '#878787', fontSize: '0.75rem' }}>
            (24)
          </Typography>
        </Box>

        {/* Price Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, marginBottom: 0.75 }}>
          <Typography
            variant="h6"
            sx={{
              color: '#212121',
              fontWeight: 700,
              fontSize: '1.1rem'
            }}
          >
            ₹{Number(product.price || 0).toFixed(0)}
          </Typography>
          {discount > 0 && (
            <Typography
              variant="caption"
              sx={{
                color: '#878787',
                textDecoration: 'line-through',
                fontSize: '0.8rem'
              }}
            >
              ₹{originalPrice}
            </Typography>
          )}
        </Box>

        {/* Description */}
        <Typography
          variant="caption"
          sx={{
            color: '#878787',
            fontSize: '0.8rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
            marginBottom: 0.75,
            display: 'block'
          }}
        >
          {product.description}
        </Typography>

        {/* Delivery Info */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <LocalShippingIcon sx={{ fontSize: '1rem', color: '#ff9f00' }} />
          <Typography variant="caption" sx={{ color: '#ff9f00', fontSize: '0.75rem', fontWeight: 500 }}>
            Free delivery
          </Typography>
        </Box>
      </CardContent>

      {/* Actions */}
      <Box
        sx={{
          padding: '0 12px 12px',
          display: 'flex',
          gap: 0.75,
          flexDirection: { xs: 'column', sm: 'row' }
        }}
      >
        <Button
          fullWidth
          size="small"
          variant="contained"
          onClick={handleAddCart}
          disabled={!inStock}
          startIcon={<ShoppingCartIcon sx={{ fontSize: '1rem' }} />}
          sx={{
            backgroundColor: '#ff9f00',
            color: 'white',
            textTransform: 'uppercase',
            fontWeight: 600,
            fontSize: '0.7rem',
            padding: '6px 8px',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: '#e68a00',
              boxShadow: '0 2px 8px rgba(255, 159, 0, 0.3)'
            },
            '&:active': {
              transform: 'scale(0.98)'
            },
            '&:disabled': {
              backgroundColor: '#ccc',
              color: '#666'
            }
          }}
          aria-label={`Add ${product.name} to cart`}
        >
          Add
        </Button>
        <Button
          fullWidth
          size="small"
          variant="contained"
          onClick={() => onBuyNow(product)}
          disabled={!inStock}
          startIcon={<LocalShippingIcon sx={{ fontSize: '1rem' }} />}
          sx={{
            backgroundColor: '#fb641b',
            color: 'white',
            textTransform: 'uppercase',
            fontWeight: 600,
            fontSize: '0.7rem',
            padding: '6px 8px',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: '#e05513',
              boxShadow: '0 2px 8px rgba(251, 100, 27, 0.3)'
            },
            '&:active': {
              transform: 'scale(0.98)'
            },
            '&:disabled': {
              backgroundColor: '#ccc',
              color: '#666'
            }
          }}
          aria-label={`Buy now ${product.name}`}
        >
          Buy
        </Button>
      </Box>
    </Card>
  );
}

export default ProductCard;
