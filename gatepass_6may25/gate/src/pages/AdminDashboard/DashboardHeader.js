import React from 'react';
import {
  Typography,
  Box,
  IconButton,
  useTheme,
  useMediaQuery,
  Divider,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

const DashboardHeader = ({ headerNameVar }) => {
  // Theme and Media Query
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <>
      <Box
        display="flex"
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        mb={2}
      >
        {/* Back Button */}
        {/* <IconButton color="primary" onClick={handleBackClick}>
          <ArrowBackIcon />
        </IconButton> */}

        {/* Header Text */}
        <Box width={'100%'} flexGrow={1}>
          <Typography
            variant={isMobile ? 'h6' : 'h5'}
            sx={{
              fontWeight: 'bold',
              letterSpacing: '0.5px',
              color: '#3c3950',
              textAlign: 'center',
              marginBottom: '16px',
            }}
          >
            {headerNameVar || 'Loading...'}
          </Typography>
        </Box>
      </Box>
      {/* <Divider sx={{ height: 2, backgroundColor: "black" }} /> */}
    </>
  );
};

export default DashboardHeader;
