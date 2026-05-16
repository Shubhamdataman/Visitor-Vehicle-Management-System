import React, { useState, useEffect, useRef } from 'react';
import DMFormLayout from '../../../components/DMFormLayout';
import { useAuth } from '../../../context/AuthContext';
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
import { getUnixTimestamp } from '../../../../../shared/src';

const VehicleCheckOutForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authData } = useAuth();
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
        }
      );

      const { outDate, outTime } = getCurrentDateTime();
      setFormData({
        inDate: res.data.data.gateInDate,
        inTime: res.data.data.gateInTime,
        outDate: outDate,
        outTime: outTime,
        entryNo: id,
        inGateNo: res.data.data.gateInNoName,
        outGateNo: null,
        driverName: res.data.data.driverName,
        purpose: res.data.data.purpose,
        refNo: res.data.data.refNo,
        party: res.data.data.partyCode,
        transporter: res.data.data.transporterCode,
        vehicleType: res.data.data.vehicleTypeName,
        vehNo: res.data.data.vehicleNo,
        docGrossWt: res.data.data.docGrossWt,
        docTareWt: res.data.data.docTareWt,
        docNetWt: res.data.data.docNetWt,
        remarks: res.data.data.remarks,
      });
      setDocId(res.data.data.DocId);
      const belongingsData =
        res.data.data?.belongings?.map((item, index) => ({
          id: item.id.v_SNo,
          v_SNo: item.id.v_SNo,
          itemDesc: item.itemDescription,
          quantity: item.qty,
          remarks: item.remark,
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
    <>
      <Backdrop open={loading} sx={{ color: '#000', zIndex: 10 }}>
        <CircularProgress color="inherit" size="8rem" />
      </Backdrop>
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
            boxShadow: 2,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'auto',
          }}
        >
          <CardContent
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              flexGrow: 1,
              p: 5,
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

            <Box sx={{ width: '100%', mt: 2 }}>
              <Typography sx={{ fontSize: 16, fontWeight: 600 }}>
                Products Details
              </Typography>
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
                    rowHeight={28}
                    getRowId={(row) => row.id}
                    pageSizeOptions={[5, 10, 20]}
                    paginationModel={paginationModel}
                    onPaginationModelChange={handlePaginationChange}
                    pagination
                    // slots={{
                    //   footer: () => <CustomFooter onAddProduct={handleOpen} />,
                    // }}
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
            </Box>

            <Box sx={{ width: '100%', textAlign: 'center' }}>
              <Button
                onClick={handleSubmit}
                variant="contained"
                sx={{
                  mt: 3,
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
              </Button>
            </Box>
          </CardContent>
        </DmCard>
      </DmCard>
    </>
  );
};

export default VehicleCheckOutForm;
