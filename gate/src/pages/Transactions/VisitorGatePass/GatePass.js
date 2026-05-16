import React from 'react';
import {
  CardContent,
  CardHeader,
  Grid,
  Typography,
  Box,
  useMediaQuery,
  Button,
  CardActions,
} from '@mui/material';
import { DmCard } from '@gate/shared';
import { useLocation } from 'react-router-dom';

const GatePass = () => {
  const isMobile = useMediaQuery('(max-width:600px)');

  // Sample Visitor Data
  const visitorData = {
    visitorName: 'Shubham Keshri',
    visitorAddress: 'Shivala and Shyam Nagar',
    phoneNumber: '9912348342',
  };
  const { state } = useLocation();
  const { qrCode, name, contact, address } = state || {};
  console.log('geCodeee', name, contact, address);

  return (
    <DmCard
      sx={{
        width: isMobile ? '100%' : '450px',
        mx: 'auto',
        mt: 5,
        boxShadow: 3,
        borderRadius: 2,
        border: '1px solid #ddd',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Header */}
      <CardHeader
        title="VISITOR PASS"
        titleTypographyProps={{
          variant: 'h6',
          align: 'center',
          sx: { color: '#000', fontWeight: 600 },
        }}
        sx={{
          width: '100%',
          bgcolor: '#F0F7EE', // Light Gray Background
          textAlign: 'center',
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
          p: 2,
        }}
      />

      {/* Visitor Details */}
      <CardContent
        sx={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          p: 2,
        }}
      >
        <Grid
          container
          spacing={2}
          justifyContent="space-between"
          alignItems="center"
          sx={{ width: '100%', mb: 2 }}
        >
          {/* Visitor Photo Placeholder */}
          <Grid item xs={6} textAlign="center">
            <Box
              sx={{
                width: 120,
                height: 120,
                bgcolor: '#e0e0e0',
                borderRadius: 2,
                mx: 'auto',
              }}
            />
            <Typography variant="body2" sx={{ mt: 1, color: '#777' }}>
              Visitor Photo
            </Typography>
          </Grid>

          {/* QR Code */}
          <Grid item xs={6} textAlign="center">
            {qrCode && (
              <img
                src={`data:image/png;base64,${qrCode}`}
                alt="QR-style image"
                style={{
                  width: '120px',
                  height: '120px',
                  border: '2px solid #000',
                  padding: '8px',
                  backgroundColor: '#fff',
                  borderRadius: '8px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                }}
              />
            )}
            <Typography variant="body2" sx={{ mt: 1, color: '#777' }}>
              QR Code
            </Typography>
          </Grid>
        </Grid>

        {/* Visitor Name */}
        <Typography
          variant="h6"
          textAlign="center"
          sx={{ mt: 1, mb: 2, color: '#494368' }}
        >
          {name}
        </Typography>
        <Grid container spacing={1} justifyContent="center">
          <Grid item xs={12}>
            <Typography variant="body2" sx={{ color: '#777' }}>
              <strong>Contact Number:</strong>
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {contact}
            </Typography>
          </Grid>

          <Grid item xs={12} sx={{ mt: 1 }}>
            <Typography variant="body2" sx={{ color: '#777' }}>
              <strong>Address:</strong>
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {address}
            </Typography>
          </Grid>
        </Grid>
      </CardContent>

      {/* Button */}
      <CardActions
        sx={{
          justifyContent: 'center',
          p: 2,
        }}
      >
        <Button
          sx={{
            p: 1,
            bgcolor: '#36311F',
            textAlign: 'center',
            borderRadius: 1,
            color: '#fff',
            fontSize: 12,
          }}
        >
          Download PDF
        </Button>
      </CardActions>
    </DmCard>
  );
};

export default GatePass;
