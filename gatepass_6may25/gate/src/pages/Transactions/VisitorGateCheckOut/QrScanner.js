import { Backdrop, Box, CircularProgress, Typography } from '@mui/material';
import axios from 'axios';
import { Html5QrcodeScanner } from 'html5-qrcode';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const QrScanner = () => {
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
        // const parsed = JSON.parse(result);
        // console.log('Parsed QR Data:', parsed);
        // if (parsed.name) {
        //   axios
        //     .post('http://localhost:8080/api/checkout', {
        //       visitorId: parsed.idNo,
        //     })
        //     .then((res) => {
        //       toast.success('Checkout successful!');
        //     })
        //     .catch((err) => {
        //       console.error('Checkout failed:', err);
        //       toast.error('Checkout failed. Please try again.');
        //     })
        //     .finally(() => {
        //       setLoading(false);
        //     });
        // }
        navigate(`/gate/checkoutform/${result}`);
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

export default QrScanner;

// import React, { useState, useEffect, useRef } from "react";
// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   CardHeader,
//   Typography,
// } from "@mui/material";
// import CameraAltIcon from "@mui/icons-material/CameraAlt";
// import StopIcon from "@mui/icons-material/Stop";

// const QrScanner = () => {
//   const [hasCamera, setHasCamera] = useState(false);
//   const [cameraActive, setCameraActive] = useState(false);
//   const videoRef = useRef(null);

//   // ✅ Check if camera is available
//   useEffect(() => {
//     if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
//       setHasCamera(true);
//     }

//     // ✅ Cleanup function to stop camera on unmount
//     return () => {
//       if (videoRef.current && videoRef.current.srcObject) {
//         const stream = videoRef.current.srcObject;
//         const tracks = stream.getTracks();
//         tracks.forEach((track) => track.stop());
//       }
//     };
//   }, []);

//   // ✅ Start Camera
//   const startCamera = async () => {
//     try {
//       if (videoRef.current) {
//         const stream = await navigator.mediaDevices.getUserMedia({
//           video: { facingMode: "environment" }, // Use back camera
//         });
//         videoRef.current.srcObject = stream;
//         setCameraActive(true);
//       }
//     } catch (err) {
//       console.error("Error accessing camera:", err);
//       setCameraActive(false);
//     }
//   };

//   // ✅ Stop Camera
//   const stopCamera = () => {
//     if (videoRef.current && videoRef.current.srcObject) {
//       const stream = videoRef.current.srcObject;
//       const tracks = stream.getTracks();
//       tracks.forEach((track) => track.stop());
//       videoRef.current.srcObject = null;
//       setCameraActive(false);
//     }
//   };

//   return (
//     <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
//       <Card sx={{ boxShadow: 4, borderRadius: 2 }}>
//         <CardHeader
//           title="QR Scanner"
//           sx={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//           }}
//         />
//         <CardContent>
//           {!hasCamera ? (
//             <Typography variant="body1" color="error" textAlign="center">
//               Camera access is not available on this device or browser.
//             </Typography>
//           ) : (
//             <Box
//               sx={{
//                 position: "relative",
//                 aspectRatio: "16/9",
//                 bgcolor: "#f0f0f0",
//                 borderRadius: 2,
//                 overflow: "hidden",
//               }}
//             >
//               {!cameraActive && (
//                 <Box
//                   sx={{
//                     position: "absolute",
//                     inset: 0,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     bgcolor: "rgba(0, 0, 0, 0.5)",
//                     color: "#fff",
//                   }}
//                 >
//                   <Typography>
//                     Click "Start Camera" to scan a QR code
//                   </Typography>
//                 </Box>
//               )}
//               <video
//                 ref={videoRef}
//                 autoPlay
//                 playsInline
//                 style={{
//                   width: "100%",
//                   height: "100%",
//                   objectFit: "cover",
//                   display: cameraActive ? "block" : "none",
//                 }}
//               />
//             </Box>
//           )}

//           <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
//             {hasCamera && (
//               <Button
//                 variant="contained"
//                 color={cameraActive ? "error" : "primary"}
//                 onClick={cameraActive ? stopCamera : startCamera}
//                 startIcon={cameraActive ? <StopIcon /> : <CameraAltIcon />}
//                 sx={{ minWidth: 150 }}
//               >
//                 {cameraActive ? "Stop Camera" : "Start Camera"}
//               </Button>
//             )}
//           </Box>

//           {cameraActive && (
//             <Typography
//               textAlign="center"
//               variant="body2"
//               color="text.secondary"
//               sx={{ mt: 2 }}
//             >
//               Position the QR code within the camera view to scan
//             </Typography>
//           )}
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default QrScanner;
