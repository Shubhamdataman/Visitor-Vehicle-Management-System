import React, { useState, useEffect, useRef } from 'react';
import DMFormLayout from '../../../components/DMFormLayout';
import {
  DmTextfield,
  DmCard,
  DmButton,
  DmMultiHelp,
  showToast,
  DistrictAutocomplete,
  VehicleAutoComplete,
  getUnixTimestamp,
  convertDateToUnixTimestam,
} from '@gate/shared';
import { useAuth } from '../../../context/AuthContext';
import {
  CameraAlt,
  AttachFile,
  Close,
  Download,
  CloudUpload,
} from '@mui/icons-material';
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  CardContent,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography,
  useMediaQuery,
  IconButton,
  InputAdornment,
  CircularProgress,
  CardHeader,
} from '@mui/material';
import Webcam from 'react-webcam';

import CameraIcon from '@mui/icons-material/Camera';
import { format } from 'date-fns';
import {
  DataGrid,
  GridFooterContainer,
  GridPagination,
} from '@mui/x-data-grid';
import MobileCard from './MobileCard';
import axios from 'axios';
import { getCities, getEmployees, getRuleCode, saveData } from './api';
import { useNavigate } from 'react-router-dom';
import { decryptData, encryptData } from '../../../../../shared/src';
import CryptoJS from 'crypto-js';
const VisitorGatePass = () => {
  const navigate = useNavigate();
  const { authData, setAuthData } = useAuth();
  const secretKey = CryptoJS.enc.Base64.parse(authData?.secret_key?.encoded);
  const [qr, setQr] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    mobile: '',
    inGateNo: null,
    visitorName: '',
    identityType: '',
    identityNo: '',
    orgName: '',
    address: '',
    city: '',
    cityCode: '',
    vehicleType: '',
    vehicleNo: '',
    empName: '',
    empMobNo: '',
    personToMeet: '',
    empSubCode: '',
    purpose: '',
  });
  const [selectedRowHelp1, setSelectedRowHelp1] = useState(null);
  const [empHelpRows, setEmpHelpRows] = useState([
    {
      code: '',
      name: '',
      DiplayName: '',
      des: '',
      department: '',
      contact: '',
    },
  ]);
  const empHelpColumns = [
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'DiplayName', headerName: 'D. Name', flex: 1 },
    { field: 'des', headerName: 'Desig.', flex: 1 },
    { field: 'department', headerName: 'Dept.', flex: 1 },
    { field: 'contact', headerName: 'Contact', flex: 1 },
  ];
  const [selectedRowHelp, setSelectedRowHelp] = useState(null);
  const [cityHelpRows, setCityHelpRows] = useState([
    {
      code: '',
      state: '',
      city: '',
    },
  ]);

  const cityHelpColumns = [
    { field: 'city', headerName: 'City', flex: 1 },
    { field: 'state', headerName: 'State', flex: 1 },
  ];

  const [imageData, setImageData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getRuleCode();
        setImageData(response);
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchData();
  }, []);

  const [photos, setPhotos] = useState([]);

  const webcamRefVisitor = useRef(null);
  const webcamRefIdentity = useRef(null);

  const [images, setImages] = useState({
    visitor: null,
    identity: null,
  });

  useEffect(() => {
    console.log('images', images);
  }, [images]);

  const [isCameraOpen, setIsCameraOpen] = useState({
    visitor: false,
    identity: false,
  });

  const handleFileChange = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const validationRules = {
      visitor: {
        allowedTypes: ['image/png', 'image/jpeg'],
        maxSizeKB: 5120,
        errorMsg:
          'Only PNG and JPEG images under 5MB are allowed for Visitor Image.',
      },
      identity: {
        allowedTypes: ['image/png', 'image/jpeg', 'image/bmp', 'image/gif'],
        maxSizeKB: 5120,
        errorMsg:
          'Only PNG, JPEG, BMP, and GIF images under 5MB are allowed for Identity Image.',
      },
    };

    const rules = validationRules[type];
    if (rules) {
      if (!rules.allowedTypes.includes(file.type)) {
        showToast('error', rules.errorMsg);
        return;
      }

      const sizeInKB = file.size / 1024;
      if (sizeInKB > rules.maxSizeKB) {
        showToast('error', rules.errorMsg);
        return;
      }
    }

    try {
      await uploadImage(file, type, false);
    } catch (error) {
      console.error('Image upload failed:', error);
    }
  };

  const capture = async (type) => {
    const webcamRef = type === 'visitor' ? webcamRefVisitor : webcamRefIdentity;

    if (webcamRef.current) {
      const imgSrc = webcamRef.current.getScreenshot();

      try {
        await uploadImage(imgSrc, type, true); // Pass true for isWebcam

        setIsCameraOpen((prev) => ({ ...prev, [type]: false }));
      } catch (error) {
        console.error('Capture failed:', error);

        showToast('error', `Failed to capture ${type} image: ${error.message}`);
      }
    }
  };

  // ✅ Remove Image
  const removeImage = (type) => {
    setImages((prev) => ({ ...prev, [type]: null }));
    setIsCameraOpen((prev) => ({ ...prev, [type]: false }));
  };

  // ✅ Download Image
  const downloadImage = (type) => {
    const image = images[type];
    if (image) {
      const link = document.createElement('a');
      link.href = image;
      link.download = `${type}_image.png`;
      link.click();
    }
  };
  // ✅ Unified Image Upload Handler
  const getRuleCodeForType = (type) => {
    switch (type) {
      case 'visitor':
        return imageData.find((item) => item.ruleCode === 'VGP');
      case 'identity':
        return imageData.find((item) => item.ruleCode === 'VISHO');
      default:
        return null;
    }
  };
  const uploadImage = async (imageData, type, isWebcam = false) => {
    try {
      setIsUploading(true);

      const formData = new FormData();
      const ruleDetails = getRuleCodeForType(type);
      if (!ruleDetails) {
        showToast('error', `Rule code not found for ${type}`);
        return;
      }
      console.log(ruleDetails);

      // Handle both file and webcam data

      if (isWebcam) {
        // Convert base64 webcam image to Blob

        const blob = await fetch(imageData).then((res) => res.blob());

        formData.append('image', blob, `${type}_capture.jpg`);
      } else {
        formData.append('image', imageData);
      }

      const response = await axios.post(
        'http://192.168.6.7:8080/api/v1/upload-image',

        formData,

        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response?.status === 200) {
        // Create preview URL

        const previewUrl = isWebcam
          ? imageData
          : URL.createObjectURL(imageData);

        setImages((prev) => ({ ...prev, [type]: previewUrl }));

        const updatedPhotos = [
          ...photos,
          {
            fileLinkId: response.data?.fileLink,
            fileName: `${type}_image.jpg`,
            fileType: ruleDetails.fileType || 'Snapshot',
            mimeType: response.data?.mimeType,
            tempCollectionName: response?.data?.tempCollectionName,
            ruleCode: ruleDetails.ruleCode,
            sno: 1,
          },
        ];
        setPhotos(updatedPhotos);

        showToast('success', `${type} image uploaded successfully`);
        return response.data;
      }
    } catch (error) {
      console.error(`Upload failed for ${type}:`, error);

      showToast('error', `Failed to upload ${type} image: ${error.message}`);

      throw error; // Re-throw the error if you need to handle it elsewhere
    } finally {
      setIsUploading(false);
    }
  };

  // ✅ Reusable Camera Section
  const renderCameraSection = (type, label, webcamRef) => (
    <Box
      sx={{
        maxWidth: '100%', // ✅ Reduced size
        width: '100%',
        border: '1px solid #ccc',
        borderRadius: 2,
        boxShadow: 2,
        overflow: 'hidden',
        backgroundColor: '#fff',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 1 }}>
        <Typography
          variant="subtitle1"
          sx={{
            textAlign: 'center',
            py: 1,
            fontWeight: 'bold',
            fontSize: '14px',
          }}
        >
          {label}
        </Typography>
        <IconButton onClick={() => removeImage(type)}>
          <Close size="small" sx={{ color: 'red' }} />
        </IconButton>
      </Box>

      {/* ✅ Image or Camera Preview */}
      <Box
        sx={{
          width: '100%',
          height: 150, // ✅ Smaller height
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#f9f9f9',
        }}
      >
        {images[type] ? (
          <img
            src={images[type]}
            alt={label}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        ) : isCameraOpen[type] ? (
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <p>Click camera icon</p>
        )}
      </Box>

      {/* ✅ Button Actions */}
      <Box sx={{ display: 'flex' }}>
        <IconButton
          onClick={() =>
            setIsCameraOpen((prev) => ({ ...prev, [type]: !prev[type] }))
          }
          sx={{
            flex: 1,
            backgroundColor: '#eee',
            borderRadius: 0,
          }}
        >
          <CameraAlt />
        </IconButton>

        <IconButton
          onClick={() => capture(type)}
          sx={{ flex: 1, backgroundColor: '#eee', borderRadius: 0 }}
        >
          <CameraIcon sx={{ color: 'blue' }} />
        </IconButton>

        <IconButton
          component="label"
          sx={{ flex: 1, backgroundColor: '#eee', borderRadius: 0 }}
        >
          <AttachFile />
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => handleFileChange(e, type)}
          />
        </IconButton>
      </Box>
    </Box>
  );

  const [gadgets, setGadgets] = useState([]);
  const finalGadget = gadgets.map(({ id, ...rest }) => rest);
  const [gadgetForm, setGadgetsForm] = useState({
    gadgetName: '',
    brand: '',
    modalName: '',
    imei: '',
    remarks: '',
  });
  const [open, setOpen] = useState(false);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  const isMobile = useMediaQuery('(max-width:1100px)');
  const isSmallMobile = useMediaQuery('(max-width:540px)');
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setGadgetsForm({
      gadgetName: '',
      brand: '',
      modalName: '',
      imei: '',
      remarks: '',
    });
  };
  const handleGadgetChange = (e) => {
    const { name, value } = e.target;
    setGadgetsForm((prev) => ({ ...prev, [name]: value }));
  };
  const addGadget = () => {
    const { gadgetName } = gadgetForm;

    // Validation
    if (!gadgetName) {
      showToast('error', 'Please fill all required fields!');
      return;
    }

    setGadgets((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        ...gadgetForm,
      },
    ]);

    handleClose();
  };
  const handlePaginationChange = (newModel) => {
    setPaginationModel(newModel);
  };

  const columns = [
    { field: 'id', headerName: 'S.No', flex: 0.5 },
    { field: 'gadgetName', headerName: 'Gadget Name', flex: 1 },
    { field: 'brand', headerName: 'Brand', flex: 1 },
    { field: 'modalName', headerName: 'Model', flex: 1 },
    { field: 'imei', headerName: 'IMEI No.', flex: 1 },
    { field: 'remarks', headerName: 'Remarks', flex: 1 },
  ];

  const getCurrentDateTime = () => {
    const now = new Date();
    return {
      date: format(now, 'dd-MMM-yyyy'),
      time: format(now, 'HH:mm'),
    };
  };

  useEffect(() => {
    const { date, time } = getCurrentDateTime();
    setFormData((prev) => ({
      ...prev,
      date,
      time,
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isFormValid = () => {
    return (
      formData.inGateNo &&
      formData.visitorName &&
      formData.purpose &&
      formData.address &&
      formData.city &&
      formData.personToMeet &&
      gadgets.length > 0
    );
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) {
      showToast('error', 'Please fill all required fields.');
      return;
    }
    const { date, time } = getCurrentDateTime();

    const updatedFormData = {
      // ...formData,
      mobile: formData?.mobile,
      inGateNoCode: formData?.inGateNo?.code || '',
      visitorName: formData.visitorName,
      identityType: formData.identityType,
      identityNo: formData.identityNo,
      orgName: formData.orgName,
      address: formData.address,
      // employee: formData.empName,
      city: formData.city,
      cityCode: formData.cityCode,
      vehicleTypeCode: formData.vehicleType?.code || null,
      vehicleTypeName: formData.vehicleType?.name || '',
      vehicleNo: formData.vehicleNo,
      empSubCode: formData.empSubCode || null,
      personToMeet: formData.personToMeet,
      purpose: formData.purpose,
      date: getUnixTimestamp(date).toString(),
      time: getUnixTimestamp(time).toString(),
      gateOutBy: authData?.userName,
      gadgets: finalGadget,
      images: photos,
    };

    let encryptedData = encryptData(updatedFormData, secretKey);

    let payload = { data: encryptedData };

    try {
      const response = await axios.post(
        'http://192.168.6.7:8080/api/v1/save',
        payload,
        {
          headers: { authKey: authData?.authKey },
        }
      );
      const newKey = response.headers['authkey']?.toString();

      if (newKey && authData?.authKey !== newKey) {
        setAuthData((prev) => ({ ...prev, authKey: newKey }));
      }
      const decryptedData = decryptData(response?.data?.data, secretKey);
      console.log('decryptedData', decryptedData);
      // if (response.status === 200) {
      showToast('success', 'Visiter Entry success');

      setQr(decryptedData.QR);
      // }
      navigate('/vis/receipt', {
        state: {
          qrCode: decryptedData?.data?.QR,
          name: decryptedData?.data?.visitorName,
          contact: decryptedData?.data?.Mobile,
          address: decryptedData?.data?.Address,
          recId: decryptedData?.data?.RecId,
          visitorImage: decryptedData?.data?.visitorImage,
        },
      });
    } catch (err) {
      console.error(err);
      showToast('error', 'error in Submit Visiter Entry');
    }
  };

  const handleKeyDown = (event, maxLength) => {
    if (
      (!/[0-9]/.test(event.key) &&
        event.key !== 'Backspace' &&
        event.key !== 'Delete' &&
        event.key !== 'ArrowLeft' &&
        event.key !== 'ArrowRight' &&
        event.key !== 'Tab') ||
      (/[0-9]/.test(event.key) && event.target.value.length >= maxLength)
    ) {
      event.preventDefault();
    }
  };

  const CustomFooter = () => {
    return (
      <GridFooterContainer
        sx={{ px: 2, display: 'flex', justifyContent: 'space-between' }}
      >
        <Box />
        <DmButton
          variant="contained"
          onClick={handleOpen}
          sx={{
            backgroundColor: '#5C80BC',
            color: '#fff',
            borderRadius: '16px',
            '&:hover': {
              backgroundColor: '#5273a9',
            },
          }}
        >
          Add Product
        </DmButton>
        <GridPagination />
      </GridFooterContainer>
    );
  };

  return (
    <>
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
                flexDirection: isMobile ? 'column-reverse' : 'row',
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
                <Grid item xs={12} sm={6} md={4}>
                  <DistrictAutocomplete
                    value={formData.inGateNo}
                    label="In-Gate No."
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(event, newValue) => {
                      console.log(newValue);
                      setFormData((prev) => ({
                        ...prev,
                        inGateNo: newValue,
                      }));
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Select Gate No"
                        variant="outlined"
                        helperText=""
                        required={true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    fullWidth
                    label="Mobile Number"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    onKeyDown={(event) => handleKeyDown(event, 10)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    fullWidth
                    label="Visitor Name"
                    name="visitorName"
                    required={true}
                    value={formData.visitorName}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={12}>
                  <DmTextfield
                    fullWidth
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required={true}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <DmMultiHelp
                    required={true}
                    label={'City'}
                    value={formData.city}
                    setValue={(newValue) => {
                      setFormData({
                        ...formData,
                        city: newValue.city,
                        cityCode: newValue.code,
                      });
                    }}
                    rows={cityHelpRows}
                    setRows={setCityHelpRows}
                    setSelectedRow={setSelectedRowHelp}
                    columns={cityHelpColumns}
                    fetchRows={(page, size, sort) =>
                      getCities(page, size, sort)
                    }
                    pageSize={5}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <DmTextfield
                    fullWidth
                    label="Organization Name"
                    name="orgName"
                    value={formData.orgName}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <DmTextfield
                    fullWidth
                    label="Identity Type"
                    name="identityType"
                    value={formData.identityType}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    fullWidth
                    label="Identity No."
                    name="identityNo"
                    value={formData.identityNo}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <VehicleAutoComplete
                    value={formData.vehicleType}
                    label="Vehicle Type"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(event, newValue) =>
                      setFormData((prev) => ({
                        ...prev,
                        vehicleType: newValue,
                      }))
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Vehicle Type"
                        variant="outlined"
                        helperText=""
                        // required={true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    fullWidth
                    label="Vehicle No."
                    name="vehicleNo"
                    value={formData.vehicleNo}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={8}>
                  <DmMultiHelp
                    label={'Employee Name'}
                    value={formData.empName}
                    setValue={(newValue) => {
                      if (!newValue) {
                        // When employee is cleared
                        setFormData({
                          ...formData,
                          empName: '',
                          empMobNo: '',
                          personToMeet: '',
                          empSubCode: '',
                        });
                      } else {
                        // When employee is selected
                        setFormData({
                          ...formData,
                          empName: newValue.name,
                          empMobNo: newValue.contact,
                          personToMeet: newValue.DiplayName,
                          empSubCode: newValue.code,
                        });
                      }
                    }}
                    rows={empHelpRows}
                    setRows={setEmpHelpRows}
                    setSelectedRow={setSelectedRowHelp1}
                    columns={empHelpColumns}
                    fetchRows={(page, size, sort) =>
                      getEmployees(page, size, sort)
                    }
                    pageSize={5}
                    // disabled={!isEditable}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    fullWidth
                    label="Employee Mob No."
                    name="empMobNo"
                    value={formData.empMobNo}
                    onChange={handleChange}
                    disabled={formData.empName}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    fullWidth
                    label="Person To Meet"
                    name="personToMeet"
                    value={formData.personToMeet}
                    onChange={handleChange}
                    required={true}
                    disabled={formData.empName}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    fullWidth
                    label="Purpose"
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleChange}
                    required={true}
                  />
                </Grid>
              </Grid>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: isSmallMobile ? 'column' : 'row',
                  gap: isMobile ? 2 : 0,
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: 'calc(100% - 32px)',
                }}
              >
                {/* Visitor Image Section */}
                {/* {imageData.map((item)=>{
                return(
                  renderCameraSection(
                   item,
                    webcamRefVisitor
                  )
                )
              })} */}
                {/* {
                imageData.map((i,v)=>{
                  return (
                    // {renderCameraSection(, 'Visitor Image', webcamRefVisitor)}
                  )
                })
              } */}
                <Box
                  sx={{
                    minWidth: isMobile ? '50%' : 200,
                    width: isMobile ? '100%' : '30%',
                    borderRadius: 2,
                    backgroundColor: '#fff',
                    mt: 0,
                    ml: isMobile ? 0 : 4,
                    mb: isSmallMobile ? 0 : isMobile ? 2 : 0,
                    border: '1px solid #ddd',
                  }}
                >
                  {renderCameraSection(
                    'visitor',
                    'Visitor Image',
                    webcamRefVisitor
                  )}
                </Box>
                <Box
                  sx={{
                    minWidth: isMobile ? '50%' : 200,
                    width: isMobile ? '100%' : '30%',
                    borderRadius: 2,
                    backgroundColor: '#fff',
                    mt: 0,
                    ml: isMobile ? 0 : 4,
                    mb: isSmallMobile ? 4 : isMobile ? 2 : 0,
                    border: '1px solid #ddd',
                  }}
                >
                  {renderCameraSection(
                    'identity',
                    'Identity Image',
                    webcamRefIdentity
                  )}
                </Box>
              </Box>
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
              <Grid>
                {isMobile ? (
                  <Box>
                    {gadgets.length > 0 ? (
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
                      headerHeight={20}
                      getRowId={(row) => row.id}
                      pageSizeOptions={[5, 10, 20]}
                      paginationModel={paginationModel}
                      onPaginationModelChange={handlePaginationChange}
                      pagination
                      slots={{
                        footer: () => (
                          <CustomFooter onAddProduct={handleOpen} />
                        ),
                      }}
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
              </Grid>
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
                  Submit
                </DmButton>
              </Box>
            </Box>
          </CardContent>
        </DmCard>
      </DmCard>

      <Dialog
        open={open}
        fullWidth
        maxWidth="sm"
        sx={{ backdropFilter: 'blur(4px)' }}
      >
        <DialogTitle
          sx={{ bgcolor: '#5866B0', color: 'white', textAlign: 'center' }}
        >
          Enter Gadget Details
        </DialogTitle>
        <DialogContent>
          <TextField
            size="small"
            label="Gadget Name"
            name="gadgetName"
            value={gadgetForm.gadgetName}
            onChange={handleGadgetChange}
            margin="normal"
            fullWidth
            required
          />
          <TextField
            size="small"
            label="Brand "
            name="brand"
            value={gadgetForm.brand}
            onChange={handleGadgetChange}
            margin="normal"
            fullWidth
          />
          <TextField
            size="small"
            label="Model"
            name="modalName"
            value={gadgetForm.modalName}
            onChange={handleGadgetChange}
            margin="normal"
            fullWidth
          />
          <TextField
            size="small"
            label="IMEI No."
            name="imei"
            value={gadgetForm.imei}
            onChange={handleGadgetChange}
            margin="normal"
            fullWidth
          />
          <TextField
            size="small"
            label="Remarks"
            name="remarks"
            value={gadgetForm.remarks}
            onChange={handleGadgetChange}
            margin="normal"
            fullWidth
          />
        </DialogContent>

        <DialogActions>
          <DmButton onClick={handleClose} color="secondary">
            Cancel
          </DmButton>
          <DmButton onClick={addGadget} color="primary">
            Add
          </DmButton>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default VisitorGatePass;
