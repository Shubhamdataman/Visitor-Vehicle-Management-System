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
import ReservationIcon from '@mui/icons-material/Receipt';
import InfoRow from '../Transactions/VehicleGatePass/InfoRow';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
const PatientMobileCard = ({
  patientTransactionReport,
  setPage,
  hasMore,
  isLoading,
}) => {
  const theme = useTheme();
  const observer = useRef();

  const lastCardRef = useCallback(
    (node) => {
      if (!node) return;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore) {
            setPage((prevPage) => prevPage + 1);
          }
        },
        { threshold: 1.0 }
      );

      observer.current.observe(node);
    },
    [isLoading, hasMore]
  );

  return (
    <Grid container spacing={2}>
      {patientTransactionReport.map((transaction, index) => {
        const isLast = index === patientTransactionReport.length - 1;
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
                    {transaction.gatePassNo || '-'}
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
                    label="In-Date"
                    value={transaction.gateInDate || '-'}
                  />
                  <InfoRow
                    icon={
                      <CategoryIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="In-Time"
                    value={transaction.gateinTime || '-'}
                  />
                  <InfoRow
                    icon={
                      <CalendarMonthOutlinedIcon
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
                      <CalendarMonthOutlinedIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Out-Time"
                    value={transaction.gateOutTime || '-'}
                  />
                  <InfoRow
                    icon={
                      <CalendarMonthOutlinedIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Purpose"
                    value={transaction.purpose || '-'}
                  />
                  <InfoRow
                    icon={
                      <CalendarMonthOutlinedIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Transporter"
                    value={transaction.transporterName || '-'}
                  />
                  <InfoRow
                    icon={
                      <ReservationIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Party"
                    value={transaction.partyName || '-'}
                  />
                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Driver Name"
                    value={transaction.driver || '-'}
                  />

                  <InfoRow
                    icon={
                      <CategoryIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="In-Gate"
                    value={transaction.inGateName || '-'}
                  />
                  <InfoRow
                    icon={
                      <CategoryIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Out-Gate"
                    value={transaction.outGateName || '-'}
                  />

                  <InfoRow
                    icon={
                      <CalendarMonthOutlinedIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Vehicle"
                    value={transaction.vehicleName || '-'}
                  />
                  <InfoRow
                    icon={
                      <CalendarMonthOutlinedIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Vehicle No."
                    value={transaction.vehicleNumber || '-'}
                  />

                  <InfoRow
                    icon={
                      <CalendarMonthOutlinedIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="DocGrossWt"
                    value={transaction.docGrossWt || '-'}
                  />
                  <InfoRow
                    icon={
                      <CalendarMonthOutlinedIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="DocTareWt"
                    value={transaction.docTareWt || '-'}
                  />
                  <InfoRow
                    icon={
                      <ReservationIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="DocNetWt"
                    value={transaction.docNetWt || '-'}
                  />
                  <InfoRow
                    icon={
                      <CurrencyRupeeIcon
                        fontSize="inherit"
                        color="info"
                        sx={{ color: '#f3908a' }}
                      />
                    }
                    label="Gate Out By"
                    value={transaction.gateOutBy || '-'}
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

export default PatientMobileCard;
