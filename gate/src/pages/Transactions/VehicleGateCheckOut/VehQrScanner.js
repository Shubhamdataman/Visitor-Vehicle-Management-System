import { Backdrop, Box, CircularProgress, Typography } from '@mui/material';
import axios from 'axios';
import { Html5QrcodeScanner } from 'html5-qrcode';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const VehQrScanner = () => {
  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const scanner = new Html5QrcodeScanner('qr-reader', {
      qrbox: {
        width: 250,
        height: 250,
      },
      fps: 5,
    });

    scanner.render(success, error);

    function success(result) {
      scanner.clear();
      setScanResult(result);
      console.log('Result', result);
      try {
        setLoading(true);

        navigate(`/gate/vehCheckoutform/${result}`);
      } catch (e) {
        console.warn('Failed to parse QR code data as JSON:', e);
        toast.error('Invalid QR Code format.');
        setLoading(false);
      } finally {
        setLoading(false);
      }
    }

    function error(err) {
      console.warn(err);
    }
  }, []);
  return (
    <>
      <Typography sx={{ fontSize: 20 }}>Scan QR to Check Out</Typography>
      <Backdrop open={loading} sx={{ color: '#000', zIndex: 10 }}>
        <CircularProgress color="black" size="8rem" />
      </Backdrop>
      {scanResult ? (
        <Typography>{scanResult}</Typography>
      ) : (
        <Box
          id="qr-reader"
          sx={{ width: '60%', display: 'flex', flexDirection: 'column', padding: '14px' }}
        ></Box>
      )}
    </>
  );
};
export default VehQrScanner;
