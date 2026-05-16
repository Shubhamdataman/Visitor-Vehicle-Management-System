import React from 'react';
import { Card, CardContent, Typography, Grid, Box } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import BedIcon from '@mui/icons-material/Bed';
import GRCIcon from '@mui/icons-material/NoteAlt';
import GIDIcon from '@mui/icons-material/ReceiptLong';
import OrganizationIcon from '@mui/icons-material/Business';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import CityIcon from '@mui/icons-material/PinDrop';
import InfoRow from './InfoRow';

const MobileCards = ({ gadgets }) => {
  console.log('FG', gadgets);
  return (
    <Grid sx={{marginTop: '10px'}} container spacing={2}>
      {gadgets &&
        gadgets.map((detail, index) => {
          return (
            <Grid item xs={12} key={index}>
              <Card
                sx={{
                  borderRadius: 4,
                  bgcolor: 'white',
                  boxShadow: 2,
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    boxShadow: 4,
                    transform: 'scale(1.02)',
                    cursor: 'pointer',
                  },
                }}
              >
                {/* Header Section */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    bgcolor: '#f7f9fc',
                    borderBottom: '1px solid #e0e0e0',
                    p: 2,
                    pb: 1,
                    borderRadius: '16px 16px 0 0',
                  }}
                >
                  <Typography variant="subtitle2" fontWeight="bold">
                    ID_No: {detail.id || '-'}
                  </Typography>
                </Box>

                {/* Details Section */}
                <CardContent sx={{ pb: '16px !important' }}>
                  <Grid container spacing={2}>
                    <InfoRow
                      icon={<CategoryIcon fontSize="inherit" color="info" />}
                      label="Gadget Name"
                      value={detail.belonging || '-'}
                    />
                    <InfoRow
                      icon={<BedIcon fontSize="inherit" color="info" />}
                      label="Brand"
                      value={detail.brandName || '-'}
                    />

                    <InfoRow
                      icon={<GRCIcon fontSize="inherit" color="info" />}
                      label="IMEI No."
                      value={detail.imeiNo || '-'}
                    />
                    <InfoRow
                      icon={<BedIcon fontSize="inherit" color="info" />}
                      label="Modal"
                      value={detail.modelNumber || '-'}
                    />

                    <InfoRow
                      icon={<GRCIcon fontSize="inherit" color="info" />}
                      label="Remark"
                      value={detail.remark || '-'}
                    />
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
    </Grid>
  );
};

export default MobileCards;
