import React, { useEffect, useState } from 'react';
// import DmLayout from '../../components/DmLayout';

import {
  Box,
  Button,
  CardContent,
  CardHeader,
  IconButton,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
  useMediaQuery,
} from '@mui/material';
import LoadingSpinner from './LoadingIndicator';
import NoDataMessage from './NoDataMessage';
import MobileViewCard from './MobileCard';
import DesktopDataGrid from './TransactionTable';
// import ContainerHeader from "../../layout/ContainerHeader";
import { useAuth } from '../../context/AuthContext';
import { DmCard, DmTextfield, showToast } from '../../../../shared/src';
import DashboardHeader from './DashboardHeader';
import axios from 'axios';
import PatientMobileCard from './PatientMobileCard';
import PatientTransactionTable from './PatientTransactionTable';

import DateExcel from './DateExcel';
import { format } from 'date-fns';
import { decryptData } from '../../../../shared/src';
import CryptoJS from 'crypto-js';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [page, setPage] = useState(0); // 0-based index
  const [pageSize, setPageSize] = useState(5);
  const [rowCount, setRowCount] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const navigate = useNavigate();

  const getCurrentFormattedDate = () => format(new Date(), 'yyyy-MM-dd');
  const [donationFromDate, setDonationFromDate] = useState(
    getCurrentFormattedDate()
  );
  const [donationToDate, setDonationToDate] = useState(
    getCurrentFormattedDate()
  );
  const [patientFromDate, setPatientFromDate] = useState(
    getCurrentFormattedDate()
  );
  const [patientToDate, setPatientToDate] = useState(getCurrentFormattedDate());

  const [transactionReport, setTransactionReport] = useState([]);
  const [patientTransactionReport, setPatientTransactionReport] = useState([]);
  const [loading, setLoading] = useState(true);

  const BaseUrl = 'http://192.168.6.7:8080/api/v1/';
  const { authData, setAuthData } = useAuth();
  const secretKey = CryptoJS.enc.Base64.parse(authData?.secret_key?.encoded);

  const isMobile = useMediaQuery('(max-width:900px)');

  const [selectedType, setSelectedType] = useState('donation');

  const [searchText, setSearchText] = useState('');
  const handleSelected = (e) => {
    const value = e.target.value;
    setSelectedType(value);
    setPageSize(5);
    setRowCount(0);
    setPage(0);
    setHasMore(true);

    // setTransactionReport([]);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchTransaction = async () => {
    try {
      let url =
        selectedType === 'donation'
          ? `${BaseUrl}visitor-register?fromDate=${donationFromDate}&toDate=${donationToDate}&search=${searchText}&page=${page}&size=${pageSize}`
          : `${BaseUrl}gate-entry-register?fromDate=${patientFromDate}&toDate=${patientToDate}&search=${searchText}&page=${page}&size=${pageSize}`;

      let config = {
        headers: { authKey: authData?.authKey },
      };
      //   console.log('AuthKEYY', authData?.authKey);
      const response = await axios.get(url, config);
      console.log('RW', response);
      const newKey = response.headers['authkey']?.toString();
      if (newKey && authData?.authKey !== newKey) {
        setAuthData((prev) => ({ ...prev, authKey: newKey }));
      }
      const decryptedData = decryptData(response?.data?.data, secretKey);
      console.log('decryptedData', decryptedData);
      console.log(decryptedData?.content);
      if (response.status === 204) {
        showToast('info', 'No record found!');
        setTransactionReport([]);
        setPatientTransactionReport([]);
        return;
      }
      if (selectedType === 'donation') {
        let mappedData = decryptedData?.content.map((item, index) => ({
          docId: item.docId,
          gateInDate: item.gateInDate,
          gateInTime: item.gateInTime,
          gateOutBy: item.gateOutBy,
          gateOutDate: item.gateOutDate,
          gateOutTime: item.gateOutTime,
          visitorName: item.visitorName,
          visitorAddress: item.visitorAddress,
          visitorMobile: item.visitorMobile,
          employeeName: item.employeeName,
          purpose: item.purpose,
          vehicleTypeName: item.vehicleTypeName,
          vehicleNumber: item.vehicleNumber,
          organization: item.organization,
          inGateName: item.inGateName,
          outGateName: item.outGateName,
          visitorCity: item.visitorCity,
          identificationType: item.identificationType,
          gatePassNo: item.gatePassNo,
        }));
        setRowCount(decryptedData?.totalElements);

        if (decryptedData?.content.length < pageSize && isMobile) {
          setHasMore(false);
        }
        if (!isMobile) {
          setTransactionReport(mappedData);
        } else if (page === 0) {
          setTransactionReport(mappedData);
        } else {
          setTransactionReport((prev) => [...prev, ...mappedData]);
        }

        setPatientTransactionReport([]);
      } else {
        let mappedData = decryptedData?.content.map((item, index) => ({
          docId: item.docId,
          gatePassNo: item.gatePassNo,
          gateInDate: item.gateInDate,
          gateinTime: item.gateinTime,
          partyName: item.partyName,
          transporterName: item.transporterName,
          refNo: item.refNo,
          refDate: item.refDate,
          gateOutBy: item.gateOutBy,
          gateOutDate: item.gateOutDate,
          gateOutTime: item.gateOutTime,
          driver: item.driver,
          purpose: item.purpose,
          vehicleName: item.vehicleName,
          vehicleNumber: item.vehicleNumber,
          docGrossWt: item.docGrossWt,
          docTareWt: item.docTareWt,
          docNetWt: item.docNetWt,
          unitCode: item.unitCode,
          inGateName: item.inGateName,
          outGateName: item.outGateName,
        }));
        setRowCount(decryptedData?.totalElements);
        if (decryptedData?.content.length < pageSize && isMobile) {
          console.log('patientiFFF', hasMore);
          setHasMore(false);
        } else {
          console.log('patientelseee', hasMore);
        }
        if (!isMobile) {
          setPatientTransactionReport(mappedData);
        } else if (page === 0) {
          setPatientTransactionReport(mappedData);
        } else {
          setPatientTransactionReport((prev) => [...prev, ...mappedData]);
        }
        setTransactionReport([]);
      }
    } catch (error) {
      console.error('Error fetching transaction:', error);
      showToast('error', 'Something went Wrong');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    // setLoading(true);
    fetchTransaction();
  }, [
    selectedType,
    donationFromDate,
    donationToDate,
    patientFromDate,
    patientToDate,
    BaseUrl,
    searchText,
    page,
    pageSize,
  ]);

  return (
    <DmCard
      sx={{
        height: '100vh',
        position: 'relative',
        bgcolor: '#F1F1F1',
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
          title="Gate Pass Dashboard"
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
            bgcolor: 'rgba(255, 255, 255, 0.98)',
            textAlign: 'center',
          }}
        />
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'center',
            alignItems: 'center',
            gap: { xs: 1, sm: 2 },
            mb: { xs: 1, sm: 2 },
          }}
        >
          Navigate To:
          <Button
            onClick={() => navigate('/gate/VisHome')}
            sx={{
              width: { xs: '90%', sm: 'initial' },
              backgroundColor: '#fff',
              color: '#000',
              fontSize: { xs: '0.7rem', sm: '0.8rem' },
              fontWeight: 700,
              borderRadius: '16px',
              border: '5px solid #5866B0',
              boxShadow: '2px 2px 2px rgba(0,0,0,0.1)',
              '&:hover': {
                backgroundColor: '#F1F2F8',
              },
            }}
          >
            Visitor Gate Pass
          </Button>
          <Button
            onClick={() => navigate('/gate/vehHome')}
            sx={{
              width: { xs: '90%', sm: 'initial' },
              backgroundColor: '#fff',
              color: '#000',
              fontSize: { xs: '0.7rem', sm: '0.8rem' },
              fontWeight: 600,
              borderRadius: '16px',
              border: '5px solid #5866B0',
              boxShadow: '2px 2px 2px rgba(0,0,0,0.1)',
              '&:hover': {
                backgroundColor: '#F1F2F8',
              },
            }}
          >
            Vehicle Gate Pass
          </Button>
        </Box>

        <CardContent
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            flexGrow: 1,
            overflow: 'auto',
            bgcolor: '#F3F6F9',
          }}
        >
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: isMobile ? 'center' : 'space-between',
                flexDirection: isMobile ? 'column' : 'row',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: isMobile ? 'center' : 'space-between',
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: 2,
                  width: '100%',
                }}
              >
                <ToggleButtonGroup
                  value={selectedType}
                  exclusive
                  onChange={handleSelected}
                  sx={{
                    display: 'flex',
                    justifyContent: isMobile ? 'center' : 'space-between',
                    alignItems: 'center',
                    flexDirection: 'row',
                  }}
                >
                  <ToggleButton
                    value="donation"
                    sx={{
                      textTransform: 'none',
                      borderRadius: '8px',
                      bgcolor:
                        selectedType === 'donation' ? '#30859c' : 'grey.300',
                      color: selectedType === 'donation' ? 'white' : 'black',
                      '&.Mui-selected, &.Mui-selected:hover': {
                        bgcolor: '#5866B0 !important',
                        color: 'white !important',
                      },
                    }}
                  >
                    Visitor
                  </ToggleButton>
                  <ToggleButton
                    value="patient"
                    sx={{
                      textTransform: 'none',
                      borderRadius: '8px',
                      bgcolor:
                        selectedType === 'patient' ? '#30859c' : 'grey.300',
                      color: selectedType === 'patient' ? 'white' : 'black',
                      '&.Mui-selected, &.Mui-selected:hover': {
                        bgcolor: '#5866B0 !important',
                        color: 'white !important',
                      },
                    }}
                  >
                    Vehicle
                  </ToggleButton>
                </ToggleButtonGroup>

                <DmTextfield
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value.toString())}
                  placeholder="Search..."
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              <DateExcel
                selectedType={selectedType}
                donationFromDate={donationFromDate}
                setDonationFromDate={setDonationFromDate}
                donationToDate={donationToDate}
                setDonationToDate={setDonationToDate}
                patientFromDate={patientFromDate}
                setPatientFromDate={setPatientFromDate}
                patientToDate={patientToDate}
                setPatientToDate={setPatientToDate}
              />
            </Box>

            {/* <h2>Transaction History</h2> */}
            <Box
              sx={{
                mt: 2,
                height: 'calc(100% - 20px)',
                backgroundColor: '#e6ecf2',
                display: 'flex',
                borderRadius: '16px',
                justifyContent: 'center',
                alignItems: 'flex-start',
                boxShadow: 'inset 0px 0px 3px #aaa',
                overflow: 'auto',
                width: 'calc(100% - 20px)',
                padding: '10px',
              }}
            >
              {loading ? (
                <LoadingSpinner />
              ) : (selectedType === 'donation' &&
                  transactionReport.length === 0) ||
                (selectedType === 'patient' &&
                  patientTransactionReport.length === 0) ? (
                !loading && <NoDataMessage />
              ) : isMobile ? (
                selectedType === 'donation' ? (
                  <MobileViewCard
                    transactionReport={transactionReport}
                    hasMore={hasMore}
                    isLoading={isLoading}
                    setPage={setPage}
                  />
                ) : (
                  <PatientMobileCard
                    patientTransactionReport={patientTransactionReport}
                    hasMore={hasMore}
                    isLoading={isLoading}
                    setPage={setPage}
                  />
                )
              ) : selectedType === 'donation' ? (
                <DesktopDataGrid
                  rows={transactionReport}
                  page={page}
                  setPage={setPage}
                  pageSize={pageSize}
                  setPageSize={setPageSize}
                  rowCount={rowCount}
                />
              ) : (
                <PatientTransactionTable
                  rows={patientTransactionReport}
                  page={page}
                  setPage={setPage}
                  pageSize={pageSize}
                  setPageSize={setPageSize}
                  rowCount={rowCount}
                />
              )}
            </Box>
          </Box>
        </CardContent>
      </DmCard>
    </DmCard>
  );
};

export default AdminDashboard;
