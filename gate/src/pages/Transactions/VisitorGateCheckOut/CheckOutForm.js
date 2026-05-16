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
import { getUnixTimestamp } from '../../../../../shared/src';

const CheckOutForm = () => {
  const { id } = useParams();
  const { authData } = useAuth();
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
      });
      console.log('Response skk:', res.data);
      const { outDate, outTime } = getCurrentDateTime();
      setFormData({
        inDate: res.data.data.gateInDate,
        inTime: res.data.data.gateInTime,
        outDate: outDate,
        outTime: outTime,
        gatePassName: id,
        inGateNo: res.data.data.gateInNoName,
        outGateNo: null,
        visitorName: res.data.data.visitorName,
        mobile: res.data.data.mobile,
        address: res.data.data.address,
        city: res.data.data.city,
        orgName: res.data.data.organization,
        identityType: res.data.data.identificationType,
        identityNo: res.data.data.identificationType,
        vehicleType: res.data.data.vehicleTypeName,
        vehicleNo: res.data.data.vehicleNo,

        empName: res.data.data.employeeName,
        empMobNo: res.data.data.employeeMobile,
        personToMeet: res.data.data.personToMeet,
        purpose: res.data.data.purpose,
      });
      setDocId(res.data.data.DocId);
      const belongingsData =
        res.data.data?.belongings?.map((item, index) => ({
          id: item.id.v_SNo,
          v_SNo: item.id.v_SNo || '-',
          belonging: item.belonging || '-',
          brandName: item.brandName || '-',
          modelNumber: item.modelNumber || '-',
          imeiNo: item.imeiNo || '-',
          remark: item.remark || '-',
        })) || [];

      setGadgets(belongingsData);
      setImages(res.data.data.images);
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
    <DMFormLayout formName={'Visitor Gate Pass'}>
      <Backdrop open={loading} sx={{ color: '#000', zIndex: 10 }}>
        <CircularProgress color="inherit" size="8rem" />
      </Backdrop>
      <DmCard sx={{ padding: 2, mt: 2 }}>
        <CardContent>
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
          <Grid container spacing={2} sx={{ mt: 2 }}>
            {images.map((image, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ maxWidth: 250, boxShadow: 3 }}>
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
              </Grid>
            ))}
          </Grid>
          <Grid>
            <h2>Gadgets Details</h2>

            {/* DataGrid */}
            {isMobile ? (
              <Box>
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
                    '& .MuiDataGrid-columnHeaders': {
                      backgroundColor: '#97cfe0 !important',

                      fontWeight: 'bold',
                    },
                    '& .MuiDataGrid-columnHeader': {
                      backgroundColor: '#97cfe0 !important',
                      textAlign: 'center',
                    },
                    '& .MuiDataGrid-columnHeaderTitle': {
                      fontWeight: 1000,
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
                      backgroundColor: '#97cfe0',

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
          </Grid>
          <Grid container justifyContent="flex-end" sx={{ mt: 2 }}>
            <Button onClick={handleSubmit} variant="contained" color="primary">
              CheckOut
            </Button>
          </Grid>
        </CardContent>
      </DmCard>
    </DMFormLayout>
  );
};

export default CheckOutForm;

