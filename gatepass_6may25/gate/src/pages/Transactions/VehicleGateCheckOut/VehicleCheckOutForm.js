import React, { useState, useEffect, useRef } from 'react';
import DMFormLayout from '../../../components/DMFormLayout';
import { useAuth } from '../../../context/AuthContext';
import {
  DmTextfield,
  DmBox,
  DmCard,
  DmChip,
  DmTopControl,
  DmButton,
  DmUserControl,
  DmConfirmationModal,
  DmAutocomplete,
  DmDatagrid,
  DmMultiHelp,
  showToast,
  DistrictAutocomplete,
} from '@gate/shared';

import {
  Backdrop,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
  Typography,
  useMediaQuery,
} from '@mui/material';

import { format } from 'date-fns';
import { DataGrid } from '@mui/x-data-grid';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import VehMobileCard from './VehMobileCard';
import axios from 'axios';
import { decryptData, getUnixTimestamp } from '../../../../../shared/src';
import CryptoJS from 'crypto-js';
const VehicleCheckOutForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authData, setAuthData } = useAuth();
  const secretKey = CryptoJS.enc.Base64.parse(authData?.secret_key?.encoded);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    inDate: '',
    inTime: '',
    outDate: '',
    outTime: '',
    entryNo: '',
    inGateNo: '',
    outGateNo: null,
    driverName: '',
    purpose: '',
    refNo: '',
    party: '',
    transporter: '',
    vehicleType: '',
    vehNo: '',
    docGrossWt: '',
    docTareWt: '',
    docNetWt: '',
    remarks: '',
  });
  const [docId, setDocId] = useState(null);
  const [gadgets, setGadgets] = useState([]);
  const [images, setImages] = useState([]);

  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  const isMobile = useMediaQuery('(max-width:1100px)');

  const handlePaginationChange = (newModel) => {
    setPaginationModel(newModel);
  };
  const fetchData = async (id) => {
    console.log('shhs');
    try {
      const res = await axios.get(
        'http://192.168.6.7:8080/api/v1/getByRecId-gateEntry',
        {
          params: {
            recId: id,
          },
          headers: {
            authKey: authData?.authKey,
          },
        }
      );
      const newKey = res.headers['authkey']?.toString();
      if (newKey && authData?.authKey !== newKey) {
        setAuthData((prev) => ({ ...prev, authKey: newKey }));
      }
      let decryptedData = decryptData(res?.data?.data, secretKey);
      console.log('d=ecryptedData', decryptedData);
      const { outDate, outTime } = getCurrentDateTime();
      setFormData({
        inDate: decryptedData.data.gateInDate,
        inTime: decryptedData.data.gateInTime,
        outDate: outDate,
        outTime: outTime,
        entryNo: id,
        inGateNo: decryptedData.data.gateInNoName,
        outGateNo: null,
        driverName: decryptedData.data.driverName,
        purpose: decryptedData.data.purpose,
        refNo: decryptedData.data.refNo,
        party: decryptedData.data.partyCode,
        transporter: decryptedData.data.transporterCode,
        vehicleType: decryptedData.data.vehicleTypeName,
        vehNo: decryptedData.data.vehicleNo,
        docGrossWt: decryptedData.data.docGrossWt,
        docTareWt: decryptedData.data.docTareWt,
        docNetWt: decryptedData.data.docNetWt,
        remarks: decryptedData.data.remarks,
      });
      setDocId(decryptedData.data.DocId);
      const belongingsData =
        decryptedData.data?.belongings?.map((item, index) => ({
          id: item.id.v_SNo,
          v_SNo: item.id.v_SNo,
          itemDesc: item.itemDescription,
          quantity: item.qty,
          remarks: item.remark,
        })) || [];

      setGadgets(belongingsData);
      setImages(decryptedData.data.images);
    } catch (error) {
      console.error('Error fetching data:', error);
      showToast('info', 'No Record Found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(id);
  }, [id]);

  const columns = [
    { field: 'id', headerName: 'S.No', flex: 0.5 },
    { field: 'itemDesc', headerName: 'Item Description', flex: 2 },
    { field: 'quantity', headerName: 'Quantity', flex: 1 },
    { field: 'remarks', headerName: 'Remark', flex: 1 },
  ];

  const getCurrentDateTime = () => {
    const now = new Date();
    return {
      outDate: format(now, 'dd-MMM-yyyy'),
      outTime: format(now, 'HH:mm'),
    };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const isFormValid = () => {
    return formData.outGateNo;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) {
      showToast('error', 'Please fill Out Gate Number');
      return;
    }
    const { outDate, outTime } = getCurrentDateTime();

    const updatedFormData = {
      docId: docId,
      gateOutBy: authData.userName,
      outGateNoCode: formData.outGateNo?.code,
      gateOutDate: getUnixTimestamp(outDate).toString(),
      gateOutTime: getUnixTimestamp(outTime).toString(),
    };
    console.log(updatedFormData);
    try {
      const response = await axios.put(
        'http://192.168.6.7:8080/api/v1/update-gateEntry-out',
        null,
        { params: updatedFormData }
      );
      showToast('success', 'Check_out Success');
      navigate('/gate/vehHome');
    } catch (error) {
      showToast('error', 'error in checkout');
    }
  };

  return (
    <DmCard
      sx={{
        height: 'calc(100% - 28px)',
        position: 'relative',
        bgcolor: '#fff',
        display: 'flex',
        alignItems: 'start',
        justifyContent: 'start',
        borderRadius: 0,
        flexDirection: 'column',
        padding: '14px 0px',
      }}
    >
      <Backdrop open={loading} sx={{ color: '#000', zIndex: 10 }}>
        <CircularProgress color="inherit" size="8rem" />
      </Backdrop>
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
          height: 'auto',
          zIndex: 5,
          boxShadow: 2,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'visible',
          marginBottom: '10px',
        }}
      >
        <Typography
          sx={{ fontSize: 16, fontWeight: 600, padding: '15px 30px' }}
        >
          Visitor Information
        </Typography>
        <CardContent
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            flexGrow: 1,
            px: 5,
            paddingTop: 0,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              width: '100%',
              backgroundColor: '#f7f7f9',
              boxShadow: 'inset 0px 0px 5px #ccc',
              padding: '16px 20px',
              borderRadius: '10px',
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={7} md={3}>
                <DmTextfield
                  fullWidth
                  label="In-Date"
                  name="inDate"
                  value={formData.inDate}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={5} md={1.5}>
                <DmTextfield
                  fullWidth
                  label="In-Time"
                  name="inTime"
                  value={formData.inTime}
                  onChange={handleChange}
                  disabled
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={7} md={3}>
                <DmTextfield
                  fullWidth
                  label="Out-Date"
                  name="outDate"
                  value={formData.outDate}
                  onChange={handleChange}
                  disabled
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={5} md={1.5}>
                <DmTextfield
                  fullWidth
                  label="Out-Time"
                  name="outTime"
                  value={formData.outTime}
                  onChange={handleChange}
                  disabled
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Entry Number"
                  name="entryNo"
                  value={formData.entryNo}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="In-Gate No."
                  name="inGateNo"
                  value={formData.inGateNo}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DistrictAutocomplete
                  value={formData.outGateNo}
                  label="Out-Gate No."
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  onChange={(event, newValue) =>
                    setFormData((prev) => ({
                      ...prev,
                      outGateNo: newValue,
                    }))
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Out-Gate No."
                      variant="outlined"
                      helperText=""
                      required={true}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Driver Name"
                  name="driverName"
                  value={formData.driverName}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>

              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Reference Number"
                  name="refNo"
                  value={formData.refNo}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Party"
                  name="party"
                  value={formData.party}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Transporter"
                  name="transporter"
                  value={formData.transporter}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Vehicle Type"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Vehicle Number"
                  name="vehNo"
                  value={formData.vehNo}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Doc. Gross Wt."
                  name="docGrossWt"
                  value={formData.docGrossWt}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">kg</InputAdornment>
                    ),
                  }}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Doc. Tare Wt."
                  name="docTareWt"
                  value={formData.docTareWt}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">kg</InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Doc. Net Wt."
                  name="docNetWt"
                  value={formData.docNetWt}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">kg</InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Remarks"
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                    },
                  }}
                  disabled
                />
              </Grid>
            </Grid>
            {images.length > 0 && (
              <>
                <Grid
                  sx={{ justifyContent: 'space-evenly', marginTop: '13px' }}
                  container
                  spacing={2}
                >
                  {images.map((image, index) => (
                    <>
                      <Card
                        sx={{
                          maxWidth: 300,
                          boxShadow: 3,
                          ml: 4,
                          mb: isMobile ? 2 : 0,
                          border: '10px solid #eaeaea',
                        }}
                      >
                        <CardMedia
                          component="img"
                          height="150"
                          image={
                            `data:image/jpeg;base64,${image.base64}` ||
                            'https://via.placeholder.com/300x200?text=No+Image'
                          }
                          alt={image.fileName}
                          sx={{ objectFit: 'cover' }}
                        />
                        <CardContent>
                          <Typography
                            variant="body2"
                            textAlign="center"
                            color="text.secondary"
                          >
                            {image.fileName.split('.')[0]}
                          </Typography>
                        </CardContent>
                      </Card>
                    </>
                  ))}
                </Grid>
              </>
            )}
          </Box>
        </CardContent>
      </DmCard>

      <DmCard
        sx={{
          mx: 'auto',
          borderRadius: '16px',
          width: { xs: '95%', sm: '90%', md: '90%' },
          height: 'auto',
          zIndex: 5,
          boxShadow: 2,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'auto',
        }}
      >
        <Typography
          sx={{ fontSize: 16, fontWeight: 600, padding: '14px 30px' }}
        >
          Products Details
        </Typography>
        <CardContent
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            flexGrow: 1,
            px: 5,
            padding: '15px 30px',
            paddingTop: '0',
          }}
        >
          <Box
            sx={{
              width: 'calc(100% - 34px)',
              mt: 0,
              backgroundColor: '#f7f7f9',
              padding: '0px 16px',
              boxShadow: 'inset 0px 0px 5px #ccc',
              borderRadius: '10px',
            }}
          >
            {isMobile ? (
              <Box sx={{ width: '100%', textAlign: 'center' }}>
                {gadgets && gadgets.length > 0 ? (
                  <VehMobileCard gadgets={gadgets} />
                ) : (
                  <Typography
                    sx={{
                      fontSize: 12,
                      // bgcolor: '#eee',
                      textAlign: 'center',
                      mt: 1,
                    }}
                  >
                    No products added yet.
                  </Typography>
                )}
              </Box>
            ) : (
              <Box sx={{ minHeight: 200, mt: 2 }}>
                <DataGrid
                  rows={gadgets}
                  columns={columns}
                  headerHeight={20}
                  getRowId={(row) => row.id}
                  pageSizeOptions={[5, 10, 20]}
                  paginationModel={paginationModel}
                  onPaginationModelChange={handlePaginationChange}
                  pagination
                  sx={{
                    '& .MuiDataGrid-columnHeader': {
                      textAlign: 'center',
                    },
                    '& .MuiDataGrid-columnHeaderTitle': {
                      fontWeight: 600,
                      fontSize: 'smaller',
                      textWrap: 'balance',
                    },
                    '& .MuiDataGrid-cell': {
                      outline: 'none',
                      fontSize: 'smaller',
                    },
                    '& .MuiDataGrid-root': {
                      border: 'none',
                    },
                    '& .even-row': {
                      backgroundColor: '#f9f9f9',
                    },
                    '& .odd-row': {
                      backgroundColor: '#e0e0e0',
                    },
                    '& .MuiDataGrid-footerContainer': {
                      fontWeight: 'bold',
                    },
                  }}
                  disableColumnFilter
                  disableColumnMenu
                  disableColumnSelector
                  disableColumnResize
                  disableColumnSorting
                />
              </Box>
            )}

            <Box sx={{ width: '100%', textAlign: 'center' }}>
              <DmButton
                onClick={handleSubmit}
                variant="contained"
                sx={{
                  mt: 2,
                  mb: 3,
                  width: { xs: '100%', sm: '20%', md: '15%' },
                  backgroundColor: '#5C80BC',
                  color: '#fff',
                  borderRadius: '16px',
                  '&:hover': {
                    backgroundColor: '#5273a9',
                  },
                }}
              >
                Check-Out
              </DmButton>
            </Box>
          </Box>
        </CardContent>
      </DmCard>
    </DmCard>
  );
};

export default VehicleCheckOutForm;
