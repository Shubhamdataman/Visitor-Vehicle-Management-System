import React, { useState, useEffect, useRef } from 'react';
import DMFormLayout from '../../../components/DMFormLayout';
import { DmCard, DistrictAutocomplete, getUnixTimestamp } from '@gate/shared';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import KeyIcon from '@mui/icons-material/Key';
import {
  CameraAlt,
  AttachFile,
  Close,
  Download,
  CloudUpload,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Snackbar,
  TextField,
  Typography,
  useMediaQuery,
  IconButton,
  InputAdornment,
  CircularProgress,
  CardHeader,
  CardActions,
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
import {
  getCities,
  getEmployees,
  getPurpose,
  getRuleCode,
  getUnit,
  saveData,
  saveVehicleData,
} from './api';
import { useNavigate } from 'react-router-dom';
import {
  decryptData,
  DmAutocomplete,
  DmTextfield,
  encryptData,
  handleKeyDown,
  showToast,
  VehicleAutoComplete,
} from '../../../../../shared/src';
import PartyAutocomplete from '../../../../../shared/src/lib/dmToolKit/PartyAutoComplete';
import TransportAutocomplete from '../../../../../shared/src/lib/dmToolKit/TransportAutoComplete';
import CryptoJS from 'crypto-js';
import { useAuth } from '../../../context/AuthContext';
const VehicleGatePass = () => {
  const navigate = useNavigate();
  const { authData, setAuthData } = useAuth();
  const secretKey = CryptoJS.enc.Base64.parse(authData?.secret_key?.encoded);

  const [isUploading, setIsUploading] = useState(false);
  const [unit, setUnit] = useState(null);
  console.log('Unitt', unit);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    inGateNo: null,
    purpose: null,
    purposeCode: '',
    refNo: '',
    vehicleType: '',
    vehNo: '',
    driverName: '',
    docGrossWt: '',
    docTareWt: '',
    docNetWt: '',
    remarks: '',
    party: '',
    transporter: '',
  });
  useEffect(() => {
    const gross = parseFloat(formData.docGrossWt || 0);
    const tare = parseFloat(formData.docTareWt || 0);
    const net = gross - tare;
    setFormData((prev) => ({
      ...prev,
      docNetWt: isNaN(net) ? '' : net.toFixed(2),
    }));
  }, [formData.docGrossWt, formData.docTareWt]);

  const [purposeName, setPurposeName] = useState([]);
  useEffect(() => {
    const fetchPurpose = async () => {
      const data = await getPurpose();
      if (data) {
        setPurposeName(data);
      }
    };
    fetchPurpose();
  }, []);
  useEffect(() => {
    const fetchUnit = async () => {
      const data = await getUnit();
      if (data) {
        setUnit(data);
      }
    };
    fetchUnit();
  }, []);

  const [imageData, setImageData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getRuleCode();
        setImageData(response);
        console.log(response);
      } catch (error) {
        console.log('Error:', error);
      }
    };

    fetchData();
  }, []);

  const [photos, setPhotos] = useState([]);

  const webcamRefVehicle = useRef(null);
  const webcamRefIdentity = useRef(null);

  const [images, setImages] = useState({
    vehicle: null,
    identity: null,
  });

  useEffect(() => {
    console.log('images', images);
  }, [images]);

  const [isCameraOpen, setIsCameraOpen] = useState({
    vehicle: false,
    identity: false,
  });

  const handleFileChange = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const validationRules = {
      vehicle: {
        allowedTypes: ['image/png', 'image/jpeg', 'image/bmp'],
        maxSizeKB: 5120,
        errorMsg:
          'Only PNG ,BMP and JPEG images under 5MB are allowed for Vehicle Image.',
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
    const webcamRef = type === 'vehicle' ? webcamRefVehicle : webcamRefIdentity;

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
      case 'vehicle':
        return imageData.find((item) => item.ruleCode === 'GSHOT');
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
      console.log('shubham', ruleDetails);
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
        maxWidth: 300, // ✅ Reduced size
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

        {/* <IconButton
          onClick={() => downloadImage(type)}
          sx={{ flex: 1, backgroundColor: '#eee', borderRadius: 0 }}
        >
          <Download sx={{ color: 'green' }} />
        </IconButton> */}

        {/* <IconButton
          onClick={() => uploadImage(type)}
          sx={{ flex: 1, backgroundColor: '#eee', borderRadius: 0 }}
        >
          <CloudUpload sx={{ color: 'purple' }} />
        </IconButton> */}
      </Box>
    </Box>
  );

  const [gadgets, setGadgets] = useState([]);
  const finalGadget = gadgets.map(({ id, ...rest }) => rest);
  const [gadgetForm, setGadgetsForm] = useState({
    itemDesc: '',
    quantity: '',
    remarks: '',
  });
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });

  const isMobile = useMediaQuery('(max-width:900px)');
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setGadgetsForm({
      itemDesc: '',
      quantity: '',
      remarks: '',
    });
  };
  const handleGadgetChange = (e) => {
    const { name, value } = e.target;
    setGadgetsForm((prev) => ({ ...prev, [name]: value }));
  };
  const addGadget = () => {
    const { itemDesc, quantity } = gadgetForm;

    // Validation
    if (!itemDesc || !quantity) {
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

  const CustomFooter = () => {
    return (
      <GridFooterContainer
        sx={{ px: 2, display: 'flex', justifyContent: 'space-between' }}
      >
        <Box />
        <Button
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
        </Button>
        <GridPagination />
      </GridFooterContainer>
    );
  };

  const columns = [
    { field: 'id', headerName: 'S.No', flex: 0.5 },
    { field: 'itemDesc', headerName: 'Item Description', flex: 2 },
    { field: 'quantity', headerName: 'Quantity', flex: 1 },
    { field: 'remarks', headerName: 'Remarks', flex: 1 },
  ];
  const handleKeyDownAdv = (event, maxLength) => {
    const { key, target } = event;

    const allowedKeys = [
      'Backspace',
      'Delete',
      'ArrowLeft',
      'ArrowRight',
      'Tab',
    ];
    const isNumber = /^[0-9]$/.test(key);
    const isDot = key === '.';

    // Prevent input if max length is reached
    if (target.value.length >= maxLength && !allowedKeys.includes(key)) {
      event.preventDefault();
      return;
    }

    // Allow only numbers, one dot, and control keys
    if (!isNumber && !isDot && !allowedKeys.includes(key)) {
      event.preventDefault();
    }

    // Prevent multiple dots
    if (isDot && target.value.includes('.')) {
      event.preventDefault();
    }
  };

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
  const isFormValid = () => {
    return (
      formData.inGateNo &&
      formData.purpose &&
      formData.vehicleType &&
      formData.vehNo &&
      formData.docGrossWt &&
      formData.docTareWt &&
      gadgets.length > 0
    );
  };
  const saveVehicleData1 = async (p, a) => {
    const res = await axios.post(
      'http://192.168.6.7:8080/api/v1/saveGateEntry',
      p,
      {
        headers: { authKey: a },
      }
    );
    console.log(res);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) {
      showToast('error', 'Please fill all required fields.');
      return;
    }
    const { date, time } = getCurrentDateTime();
    const updatedFormData = {
      inGateNoCode: formData.inGateNo?.code,
      purposeCode: formData.purposeCode,
      refNo: formData.refNo,
      vehicleTypeCode: formData.vehicleType?.code || null,
      vehicleTypeName: formData.vehicleType?.name || null,
      vehNo: formData.vehNo,
      driverName: formData.driverName,
      docGrossWt: formData.docGrossWt,
      docTareWt: formData.docTareWt,
      docNetWt: formData.docNetWt,
      remarks: formData.remarks,
      partyCode: formData.party?.code || null,
      transporterCode: formData.transporter?.code || null,
      date: getUnixTimestamp(date).toString(),
      time: getUnixTimestamp(time).toString(),
      gateOutBy: authData?.userName,
      unitCode: unit?.code,
      gadgets: finalGadget,
      images: photos,
    };
    console.log('dataaaa', updatedFormData);
    let encryptedData = encryptData(updatedFormData, secretKey);

    let payload = { data: encryptedData };

    try {
      const response = await axios.post(
        'http://192.168.6.7:8080/api/v1/saveGateEntry',
        payload,
        {
          headers: { authKey: authData?.authKey },
        }
      );
      console.log('ReS', response);

      const newKey = response.headers['authkey']?.toString();

      if (newKey && authData?.authKey !== newKey) {
        setAuthData((prev) => ({ ...prev, authKey: newKey }));
      }
      // if (response.status === 200) {

      const decryptedData = decryptData(response?.data?.data, secretKey);
      console.log('DecryptedData', decryptedData);
      showToast('success', 'Visiter Entry success');
      navigate('/veh/receipt', {
        state: {
          qrCode: decryptedData?.data?.QR,
          recId: decryptedData?.data?.RecId,
          vehicleImage: decryptedData?.data?.visitorImage,
        },
      });
      // }
    } catch (err) {
      console.error(err);
      showToast('error', 'error in Submit Visiter Entry');
    }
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
            Vehicle Information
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
                padding: '15px 20px',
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
                  <DmAutocomplete
                    options={purposeName}
                    getOptionLabel={(option) => option.description}
                    value={
                      formData.purpose
                        ? { description: formData.purpose }
                        : null
                    }
                    onChange={(event, newValue) => {
                      console.log(newValue);
                      setFormData((prev) => ({
                        ...prev,
                        purpose: newValue ? newValue.description : '',
                        purposeCode: newValue ? newValue.code : '',
                      }));
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        label="Purpose"
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    label="Reference No."
                    value={formData.refNo}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        refNo: e.target.value,
                      }))
                    }
                    onKeyDown={(event) => handleKeyDown(event, 20)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <VehicleAutoComplete
                    value={formData.vehicleType}
                    s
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
                    required={true}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Vehicle Type"
                        variant="outlined"
                        helperText=""
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    required
                    label="Vehicle No."
                    value={formData.vehNo}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        vehNo: e.target.value,
                      }))
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DmTextfield
                    label="Driver Name"
                    value={formData.driverName}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        driverName: e.target.value,
                      }))
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <PartyAutocomplete
                    value={formData.party}
                    label=" Party"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(event, newValue) => {
                      console.log(newValue);
                      setFormData((prev) => ({
                        ...prev,
                        party: newValue,
                      }));
                    }}
                    renderInput={(params) => (
                      <TextField {...params} variant="outlined" helperText="" />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={6}>
                  <TransportAutocomplete
                    value={formData.transporter}
                    label="Transporter"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(event, newValue) => {
                      console.log(newValue);
                      setFormData((prev) => ({
                        ...prev,
                        transporter: newValue,
                      }));
                    }}
                    renderInput={(params) => (
                      <TextField {...params} variant="outlined" helperText="" />
                    )}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <DmTextfield
                    required
                    label="Doc. Gross Wt."
                    value={formData.docGrossWt}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        docGrossWt: e.target.value,
                      }))
                    }
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          {unit?.unitName}
                        </InputAdornment>
                      ),
                    }}
                    onKeyDown={(event) => handleKeyDownAdv(event, 10)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <DmTextfield
                    required
                    label="Doc. Tare Wt."
                    value={formData.docTareWt}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        docTareWt: e.target.value,
                      }))
                    }
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          {' '}
                          {unit?.unitName}
                        </InputAdornment>
                      ),
                    }}
                    onKeyDown={(event) => handleKeyDownAdv(event, 10)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <DmTextfield
                    label="Doc. Net Wt."
                    value={formData.docNetWt}
                    disabled
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          {' '}
                          {unit?.unitName}
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <DmTextfield
                    label="Remarks"
                    value={formData.remarks}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '10px',
                      },
                    }}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        remarks: e.target.value,
                      }))
                    }
                  />
                </Grid>
              </Grid>
              <Box
                sx={{
                  minWidth: 200,
                  width: isMobile ? '80%' : '30%',
                  borderRadius: 2,
                  backgroundColor: '#fff',
                  mt: isMobile ? 2 : 0,
                  ml: isMobile ? 0 : 4,
                  mb: isMobile ? 2 : 0,
                  border: '1px solid #ddd',
                }}
              >
                {renderCameraSection(
                  'vehicle',
                  'Vehicle Image',
                  webcamRefVehicle
                )}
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
              padding: '16px 30px',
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
                  <Button
                    variant="contained"
                    onClick={handleOpen}
                    sx={{
                      backgroundColor: '#5C80BC',
                      color: '#fff',
                      borderRadius: '16px',
                      my: 1,
                      marginTop: '24px !important',
                      '&:hover': {
                        backgroundColor: '#5273a9',
                      },
                    }}
                  >
                    Add Product
                  </Button>
                  {gadgets.length > 0 ? (
                    <MobileCard gadgets={gadgets} />
                  ) : (
                    <Typography
                      sx={{
                        fontSize: 12,
                        textAlign: 'center',
                        mt: 1,
                        mb: 2,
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
                    slots={{
                      footer: () => <CustomFooter onAddProduct={handleOpen} />,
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
              <Box sx={{ width: '100%', textAlign: 'center' }}>
                <Button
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
                </Button>
              </Box>
            </Box>
          </CardContent>
        </DmCard>
      </DmCard>

      <Dialog
        open={open}
        fullWidth
        maxWidth="sm"
        sx={{ backdropFilter: 'blur(2px)' }}
        PaperProps={{
          sx: {
            borderRadius: '16px',
          },
        }}
      >
        <DialogTitle
          sx={{ bgcolor: '#3B467D', color: 'white', textAlign: 'center' }}
        >
          Enter Product Details
        </DialogTitle>

        <DialogContent sx={{ mt: 1 }}>
          <TextField
            size="small"
            label="Item Description"
            name="itemDesc"
            value={gadgetForm.itemDesc}
            onChange={handleGadgetChange}
            margin="dense"
            fullWidth
            required
          />
          <TextField
            size="small"
            label="Quantity"
            name="quantity"
            value={gadgetForm.quantity}
            onChange={handleGadgetChange}
            margin="dense"
            onKeyDown={() => handleKeyDown(event, 10)}
            fullWidth
            required
          />
          <TextField
            size="small"
            label="Remarks"
            name="remarks"
            value={gadgetForm.remarks}
            onChange={handleGadgetChange}
            margin="dense"
            fullWidth
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} sx={{ color: '#5C80BC' }}>
            Cancel
          </Button>
          <Button onClick={addGadget} sx={{ color: '#5C80BC' }}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default VehicleGatePass;
