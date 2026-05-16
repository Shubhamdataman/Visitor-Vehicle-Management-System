import React, { useState } from 'react';
import {
  CardContent,
  CardHeader,
  Typography,
  Box,
  IconButton,
  useMediaQuery,
} from '@mui/material';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import ListAltIcon from '@mui/icons-material/ListAlt';
import QrScanner from './QrScanner';
import { DmCard } from '../../../../../shared/src';

import SlipData from './SlipData';

const CheckOut = () => {
  const [scanType, setScanType] = useState('qr');
  const isMobile = useMediaQuery('(max-width:900px)');

  return (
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
          title="Visitor Check Out"
          subheader="Select a method to check out the visitor"
          titleTypographyProps={
            {
              sx: {
                fontWeight: 500,
                fontSize: '32px',
              },
            }
          }
          subheaderTypographyProps={
            {
              sx: {
                // color: '#5866B0',
                fontWeight: 500,
                fontSize: '16px',
              },
            }
          }
          sx={{
            // mt: isMobile ? 0 : 5,
            bgcolor: '#FAFCFE',
            textAlign: 'center',
            paddingTop: '42px !important',
          }}
        />

        <CardContent
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            flexGrow: 1,
            overflow: 'auto',
            position: 'relative',
            bgcolor: '#F3F6F9',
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
          />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: { xs: '90%', sm: '70%', md: '70%', lg: '50%' },
              height: '100%',
              zIndex: 100,
              mt: 2
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: isMobile ? 'column' : 'row',
                gap: 2,
                p: 1,
                borderRadius: '16px',
                mb: 2,
                background: '#f9f9f9',
                boxShadow: 'inset 0px 0px 8px #aaa',
              }}
            >
              <Box sx={{ width: '100%' }}>
                <IconButton
                  onClick={() => setScanType('qr')}
                  sx={{
                    border: scanType === 'qr' ? '1px solid #ccc' : '',
                    borderRadius: scanType === 'qr' ? '16px' : '',
                    px: 5,
                    bgcolor: scanType === 'qr' ? '#fff' : '',
                    width: '100%',
                    '&:hover': {
                      borderRadius: '16px',
                    },
                  }}
                >
                  <QrCodeScannerIcon sx={{ fontSize: isMobile ? 20 : 40 }} />
                  <Typography sx={{ fontSize: 18, ml: 1 }}>QR Code</Typography>
                </IconButton>
              </Box>

              <Box sx={{ width: '100%' }}>
                <IconButton
                  onClick={() => setScanType('datagrid')}
                  sx={{
                    border: scanType === 'datagrid' ? '1px solid #ccc' : '',
                    borderRadius: scanType === 'datagrid' ? '16px' : '',
                    px: 5,
                    bgcolor: scanType === 'datagrid' ? '#fff' : '',
                    width: '100%',
                    '&:hover': {
                      borderRadius: '16px',
                    },
                  }}
                >
                  <ListAltIcon sx={{ fontSize: isMobile ? 20 : 40 }} />
                  <Typography sx={{ fontSize: 18, ml: 1 }}>
                    Slip Number
                  </Typography>
                </IconButton>
              </Box>
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                p: 2,
                borderRadius: '16px',
                background: '#f9f9f9',
                boxShadow: 'inset 0px 0px 8px #aaa',
                height: '100%',
                overflow: 'auto',
              }}
            >
              {scanType === 'qr' ? <QrScanner /> : <SlipData />}
            </Box>
          </Box>
          {/* </Box> */}
        </CardContent>
      </DmCard>
    </DmCard>
  );
};

export default CheckOut;
