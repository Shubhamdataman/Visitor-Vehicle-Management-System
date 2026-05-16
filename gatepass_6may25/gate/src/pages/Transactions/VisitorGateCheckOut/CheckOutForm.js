import React, { useState, useEffect, useRef } from 'react';
import DMFormLayout from '../../../components/DMFormLayout';

import {
  DmTextfield,
  DmBox,
  DmCard,
  DmChip,
  DmTopControl,
  DmUserControl,
  DmConfirmationModal,
  DmButton,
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
  TextField,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useAuth } from '../../../context/AuthContext';
import { format } from 'date-fns';
import { DataGrid } from '@mui/x-data-grid';
import MobileCard from './MobileCards';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { decryptData, getUnixTimestamp } from '../../../../../shared/src';
import CryptoJS from 'crypto-js';
const CheckOutForm = () => {
  const { id } = useParams();
  const { authData, setAuthData } = useAuth();
  const secretKey = CryptoJS.enc.Base64.parse(authData?.secret_key?.encoded);
  const [loading, setLoading] = useState(true);
  const [docId, setDocId] = useState(null);
  const navigate = useNavigate();
  console.log('Id', id);
  const [gadgets, setGadgets] = useState(null);
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    inDate: '',
    inTime: '',
    outDate: '',
    outTime: '',
    gatePassName: '',
    inGateNo: '',
    outGateNo: null,
    visitorName: '',
    mobile: '',
    address: '',
    city: '',
    orgName: '',
    identityType: '',
    identityNo: '',
    vehicleType: '',
    vehicleNo: '',
    empName: '',
    empMobNo: '',
    personToMeet: '',
    purpose: '',
  });
  const fetchData = async (id) => {
    try {
      const res = await axios.get('http://192.168.6.7:8080/api/v1/getByRecId', {
        params: {
          recId: id,
        },
        headers: {
          authKey: authData?.authKey,
        },
      });
      const newKey = res.headers['authkey']?.toString();
      if (newKey && authData?.authKey !== newKey) {
        setAuthData((prev) => ({ ...prev, authKey: newKey }));
      }
      let decryptedData = decryptData(res?.data?.data, secretKey);
      const { outDate, outTime } = getCurrentDateTime();
      setFormData({
        inDate: decryptedData.data.gateInDate,
        inTime: decryptedData.data.gateInTime,
        outDate: outDate,
        outTime: outTime,
        gatePassName: id,
        inGateNo: decryptedData.data.gateInNoName,
        outGateNo: null,
        visitorName: decryptedData.data.visitorName,
        mobile: decryptedData.data.mobile,
        address: decryptedData.data.address,
        city: decryptedData.data.city,
        orgName: decryptedData.data.organization,
        identityType: decryptedData.data.identificationType,
        identityNo: decryptedData.data.identificationType,
        vehicleType: decryptedData.data.vehicleTypeName,
        vehicleNo: decryptedData.data.vehicleNo,

        empName: decryptedData.data.employeeName,
        empMobNo: decryptedData.data.employeeMobile,
        personToMeet: decryptedData.data.personToMeet,
        purpose: decryptedData.data.purpose,
      });
      setDocId(decryptedData.data.DocId);
      const belongingsData =
        decryptedData.data?.belongings?.map((item, index) => ({
          id: item.id.v_SNo,
          v_SNo: item.id.v_SNo || '-',
          belonging: item.belonging || '-',
          brandName: item.brandName || '-',
          modelNumber: item.modelNumber || '-',
          imeiNo: item.imeiNo || '-',
          remark: item.remark || '-',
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
    { field: 'v_SNo', headerName: 'S_No.', flex: 1 },
    { field: 'belonging', headerName: 'Gadget Name', flex: 2 },
    { field: 'brandName', headerName: 'Brand ', flex: 1.2 },
    { field: 'modelNumber', headerName: 'Modal', flex: 1.5 },
    { field: 'imeiNo', headerName: 'IMEI No.', flex: 1.8 },
    { field: 'remark', headerName: 'Remark', flec: 2 },
  ];

  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  const isMobile = useMediaQuery('(max-width:1100px)');

  const handlePaginationChange = (newModel) => {
    setPaginationModel(newModel);
  };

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
        'http://192.168.6.7:8080/api/v1/update-gate-out',
        null,
        { params: updatedFormData }
      );
      showToast('success', 'Check_out Success');
      navigate('/gate/con');
    } catch (error) {
      showToast('error', 'error in checkout');
    }
  };

  // useEffect(() => {
  //   const fetchImages = async () => {
  //     try {
  //       const response = await axios.get(
  //         'https://jsonplaceholder.typicode.com/photos?_limit=2'
  //       ); // Replace with your API
  //       setImages(response.data);
  //     } catch (error) {
  //       console.error('Error fetching images:', error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchImages();
  // }, []);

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
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Gate Pass Number"
                  name="gatePassName"
                  value={formData.gatePassName}
                  onChange={handleChange}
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
                  label="Visitor Name"
                  name="visitorName"
                  value={formData.visitorName}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <DmTextfield
                  fullWidth
                  label="Mobile Number"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <DmTextfield
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Organization Name"
                  name="orgName"
                  value={formData.orgName}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Identity Type"
                  name="identityType"
                  value={formData.identityType}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Identity No."
                  name="identityNo"
                  value={formData.identityNo}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Vehicle Type"
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Vehicle No."
                  name="vehicleNo"
                  value={formData.vehicleNo}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Employee Name"
                  name="empName"
                  value={formData.empName}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Employee Mob No."
                  name="empMobNo"
                  value={formData.empMobNo}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Person To Meet"
                  name="personToMeet"
                  value={formData.personToMeet}
                  onChange={handleChange}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DmTextfield
                  fullWidth
                  label="Purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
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
                          <Typography variant="body2" color="text.secondary">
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
              <Box
                sx={{
                  maxHeight: '250px',
                  overflow: 'auto',
                  padding: '1px 3px',
                }}
              >
                {gadgets && gadgets.length > 0 ? (
                  <MobileCard gadgets={gadgets} />
                ) : (
                  <Typography>No gadgets added yet.</Typography>
                )}
              </Box>
            ) : (
              <Box sx={{ minHeight: 200, mt: 2 }}>
                <DataGrid
                  rows={gadgets}
                  columns={columns}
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
                    '& .MuiDataGrid-row:nth-child(2n)': {
                      backgroundColor: '#ffffff !important',
                    },
                    '& .MuiDataGrid-row:nth-child(2n + 1)': {
                      backgroundColor: '#f7f7f7 !important',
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

            <Grid container justifyContent="flex-end" sx={{ mt: 2 }}>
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
                CheckOut
              </DmButton>
            </Grid>
          </Box>
        </CardContent>
      </DmCard>
    </DmCard>
  );
};

export default CheckOutForm;
