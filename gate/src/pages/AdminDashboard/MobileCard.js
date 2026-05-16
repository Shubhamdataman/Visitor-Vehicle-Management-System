import React, { useCallback, useRef } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  useTheme,
  CircularProgress,
} from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';

// import BedIcon from "@mui/icons-material/Bed";

import ReservationIcon from '@mui/icons-material/Receipt';
import InfoRow from '../Transactions/VehicleGatePass/InfoRow';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
const MobileViewCard = ({ transactionReport, setPage, hasMore, isLoading }) => {
  console.log('shdsdsjdsjd', transactionReport);
  const theme = useTheme();
  const observer = useRef();

  const lastCardRef = useCallback(
    (node) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [isLoading, hasMore]
  );

  return (
    <Grid container spacing={2}>
      {transactionReport.map((transaction, index) => {
        const isLast = index === transactionReport.length - 1;
        return (
          <Grid
            item
            xs={12}
            key={index}
            mb={2}
            ref={isLast ? lastCardRef : null}
          >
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
                  bgcolor: theme.palette.primary.default,
                  borderBottom: '1px solid #e0e0e0',
                  p: 2,
                  pb: 1,
                  borderRadius: '16px 16px 0 0',
                  color: '#fff',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="subtitle2" color="black">
                    Gate Pass No:{transaction?.gatePassNo}
                  </Typography>
                </Box>
              </Box>

              {/* Details Section */}
              <CardContent sx={{ pb: '16px !important' }}>
                <Grid container spacing={2}>
                  <InfoRow
                    icon={
                      <CategoryIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Visitor Name"
                    value={transaction.visitorName || '-'}
                  />
                  <InfoRow
                    icon={
                      <CategoryIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="In-date"
                    value={transaction.gateInDate || '-'}
                  />
                  <InfoRow
                    icon={
                      <CalendarMonthOutlinedIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="In-Time"
                    value={transaction.gateInTime || '-'}
                  />
                  <InfoRow
                    icon={
                      <ReservationIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Out-Date"
                    value={transaction.gateOutDate || '-'}
                  />
                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Out-Time"
                    value={`${transaction.gateOutDate || '-'}`}
                  />

                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Address"
                    value={`${transaction.visitorAddress || '-'}`}
                  />
                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Visitor Mobile"
                    value={`${transaction.visitorMobile || '-'}`}
                  />
                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Vehicle"
                    value={`${transaction.vehicleTypeName || '-'}`}
                  />
                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Vehicle No."
                    value={`${transaction.vehicleNumber || '-'}`}
                  />
                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Person To Meet"
                    value={`${transaction.employeeName || '-'}`}
                  />
                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Purpose"
                    value={`${transaction.purpose || '-'}`}
                  />
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        );
      })}

      {isLoading && (
        <Grid
          item
          xs={12}
          sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}
        >
          <CircularProgress sx={{ color: '#f3908a' }} />
        </Grid>
      )}
    </Grid>
  );
};

export default MobileViewCard;
 