import React, { useState } from 'react';
import {
  useMediaQuery,
  FormControl,
  FormLabel,
  InputAdornment,
  Typography,
} from '@mui/material';
import {
  DmTextfield,
  DmBox,
  DmCard,
  DmButton,
  LoadingIndicator,
  showToast,
} from '@gate/shared';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import backgroundImg from '../../../assets/images/bkg1.png';
import datamangateLogo from '../../../assets/images/gate logo.png';
import datamanLogo from '../../../assets/images/dataman-logo.png';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../../../context/AuthContext';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { login } = useAuth();
  const [formData, setFormData] = useState({
    userName: '',
    password: '',
  });
  const isMobile = useMediaQuery('(max-width:600px)');
  const handleLogin = async (e) => {
    const loginResult = await login(formData.userName, formData.password);
    // console.log('Logging in with:', { username, password });
    if (loginResult.status) {
      showToast('success', 'login Success!');
      navigate('/admin');
      // navigate('/gate/vehHome');
    } else {
      // Set error message
      showToast('error', 'Invalid username or password');
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const renderLoginContent = () => {
    return (
      <>
        <DmBox>
          <img
            src={datamangateLogo}
            alt="Dataman Gate Logo"
            style={{
              width: isMobile ? '150px' : '200px',
              zIndex: 1,
            }}
          />
        </DmBox>
        <DmBox sx={{ fontSize: 14, marginBottom: 2, color: 'text.primary' }}>
          Let's Get You Logged In
        </DmBox>

        <FormControl fullWidth sx={{ mb: 1 }}>
          <FormLabel sx={{ mb: 1, color: '#000', fontSize: 14 }}>
            User Name
          </FormLabel>
          <DmTextfield
            name="userName"
            fullWidth
            value={formData.userName}
            onChange={(e) => handleChange(e)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon fontSize="small" sx={{ color: '#0d5f81' }} />
                </InputAdornment>
              ),
            }}
          />
        </FormControl>

        <FormControl fullWidth sx={{ my: 1 }}>
          <FormLabel sx={{ mb: 1, color: '#000', fontSize: 14 }}>
            Password
          </FormLabel>
          <DmTextfield
            name="password"
            type="password"
            fullWidth
            value={formData.password}
            onChange={(e) => handleChange(e)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon fontSize="small" sx={{ color: '#0d5f81' }} />
                </InputAdornment>
              ),
            }}
          />
        </FormControl>
        <DmBox sx={{ display: 'flex', justifyContent: 'end', width: '100%' }}>
          <Typography sx={{ fontSize: 12, color: '#000' }}>
            Forgot Password?
          </Typography>
        </DmBox>

        <DmButton
          variant="contained"
          onClick={handleLogin}
          sx={{ color: '#fff', mt: 2, fontSize: 14 }}
        >
          LOGIN
        </DmButton>
        <DmBox
          sx={{
            display: 'flex',
            alignItems: 'end',
            justifyContent: 'center',
            gap: 0.5,
            height: '100%',
          }}
        >
          <Typography sx={{ fontSize: isMobile ? 8 : 8 }}>
            Powered By
          </Typography>
          <img
            src={datamanLogo}
            alt="Dataman Logo"
            style={{ width: isMobile ? '40px' : '50px', zIndex: 1 }}
          />
        </DmBox>
      </>
    );
  };
  return loading ? (
    <LoadingIndicator />
  ) : isMobile ? (
    <DmCard
      sx={{
        width: '100%',
        height: '100vh',
        padding: 3,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 2,
        borderRadius: 0,
        boxSizing: 'border-box',
        overflow: 'auto',
        bgcolor: 'background.paper',
      }}
    >
      {renderLoginContent()}
    </DmCard>
  ) : (
    <DmBox
      sx={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <DmCard
        sx={{
          width: '350px',
          py: 2,
          px: 4,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 2,
          borderTopRightRadius: 35,
          borderTopLeftRadius: 15,
          borderBottomRightRadius: 15,
          borderBottomLeftRadius: 35,
          borderTop: '5px solid #f3f3f3',
          borderLeft: '5px solid #f3f3f3',
          bgcolor: 'background.paper',
          boxShadow: '5px 5px 5px rgba(0, 0, 0, 0.2)',
        }}
      >
        {renderLoginContent()}
      </DmCard>
    </DmBox>
  );
};

export default Login;

