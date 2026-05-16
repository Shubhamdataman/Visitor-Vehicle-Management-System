import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  CardContent,
  CardHeader,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import truck from '../../../assets/images/delivery.png';
import { DmCard } from '../../../../../shared/src';
import truckIcon from '../../../assets/images/truck.png';
import checkveh from '../../../assets/images/checkoutveh.png';
import vehiclegate from '../../../assets/images/vehiclegate.png';

const VehicleMain = () => {
  const [activeButton, setActiveButton] = useState(null);
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width:900px)');

  const handleButtonClick = (button) => {
    setActiveButton(button);
    if (button === 'checkIn') {
      navigate('/gate/vehiclegatepass');
    } else {
      navigate('/gate/vehicleCheckout');
    }
  };

  const TruckAnimation = () => {
    const [direction, cycleDirection] = useCycle(1, -1); // 1 = forward, -1 = reverse
    const [x, setX] = useState('0%');

    useEffect(() => {
      const interval = setInterval(() => {
        cycleDirection(); // flip direction every cycle
      }, 10000); // matches duration

      return () => clearInterval(interval);
    }, [cycleDirection]);
    return (
      <motion.div
        key={direction} // key forces re-render on flip
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          fontSize: isMobile ? '2rem' : '2.6rem',
          zIndex: 20,
          width: '100vw',
          pointerEvents: 'none',
        }}
        initial={{ x: direction === 1 ? '0%' : '100%' }}
        animate={{ x: direction === 1 ? '100%' : '0%' }}
        transition={{
          duration: 20,
          ease: 'linear',
        }}
      >
        <motion.div
          style={{
            display: 'inline-block',
            transform: direction === 1 ? 'scaleX(1)' : 'scaleX(-1)', // Flip icon based on direction
          }}
        >
          <img src={truck} alt="Truck" style={{ width: isMobile ? 30 : 50 }} />
        </motion.div>
      </motion.div>
    );
  };

  return (
    <>
      <DmCard
        sx={{
          height: '100vh',
          position: 'relative',
          bgcolor: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 0,
        }}
      >
        <CardHeader
          sx={{
            bgcolor: '#5866B0',
            position: 'absolute',
            top: 0,
            width: '100%',
            zIndex: 1,
            py: 10,
          }}
        />
        <DmCard
          sx={{
            mx: 'auto',
            borderRadius: '16px',
            width: { xs: '95%', sm: '90%', md: '90%' },
            height: '90%',
            zIndex: 5,
            position: 'absolute',
            boxShadow: 2,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <CardHeader
            title="Welcome to"
            subheader="Vehicle Gate"
            titleTypographyProps={{
              sx: {
                fontSize: isMobile ? 20 : 26,
              },
            }}
            subheaderTypographyProps={{
              sx: {
                color: '#5866B0',
                fontWeight: 600,
                fontSize: isMobile ? 36 : 40,
              },
            }}
            sx={{
              mt: isMobile ? 0 : 5,
              bgcolor: 'rgba(255, 255, 255, 0.98)',
              textAlign: 'center',
            }}
          />
          <CardContent
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              justifyContent: 'center',
              flexGrow: 1,
              overflow: 'auto',
              bgcolor: '#F3F6F9',
              position: 'relative',
              pt: 0,
            }}
          >
            <Box
              sx={{
                width: '100%',
                height: '100%',
                position: 'absolute',
                mx: 'auto',
                bgcolor: '#fff',
                clipPath: 'ellipse(55% 80% at top)',
                textAlign: 'center',
              }}
            >
              <Box
                component="img"
                src={vehiclegate}
                sx={{
                  width: { xs: '140px', sm: '180px', md: '200px' },
                  mx: 'auto',
                  zIndex: 100,
                  mt: 1,
                }}
              />
            </Box>
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 18,
                zIndex: 100,
                mt: { xs: 15, sm: 5, md: 16 },
                mb: 2,
              }}
            >
              What do you want to do?
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                justifyContent: 'center',
                gap: isMobile ? 3 : 10,
                zIndex: 100,
              }}
            >
              <Button
                onClick={() => handleButtonClick('checkIn')}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: { xs: 180, sm: 180, md: 220 },
                  backgroundColor: '#fff',
                  color: '#000',
                  fontSize: isMobile ? '0.9rem' : '1rem',
                  fontWeight: 600,
                  borderRadius: '16px',
                  border: '5px solid #E3E6F2',
                  boxShadow: '2px 2px 2px rgba(0,0,0,0.1)',
                  borderLeft: '5px solid #5866B0',
                  borderTop: '5px solid #5866B0',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#E3E6F2',
                  },
                }}
              >
                <Box
                  component="img"
                  src={checkveh}
                  sx={{
                    width: isMobile ? '80px' : '120px',
                  }}
                />
                Check In Vehicle
              </Button>

              <Button
                onClick={() => handleButtonClick('checkOut')}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: { xs: 180, sm: 180, md: 220 },
                  backgroundColor: '#fff',
                  color: '#000',
                  fontSize: isMobile ? '0.9rem' : '1rem',
                  fontWeight: 600,
                  borderRadius: '16px',
                  border: '5px solid #E3E6F2',
                  boxShadow: '-2px -2px 2px rgba(0,0,0,0.1)',
                  borderBottom: '5px solid #5866B0',
                  borderRight: '5px solid #5866B0',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#E3E6F2',
                  },
                }}
              >
                <Box
                  component="img"
                  src={checkveh}
                  sx={{
                    width: isMobile ? '80px' : '120px',
                    transform: 'scaleX(-1)',
                  }}
                />
                Check Out Vehicle
              </Button>
            </Box>
          </CardContent>
        </DmCard>
      </DmCard>
    </>
  );
};

export default VehicleMain;
