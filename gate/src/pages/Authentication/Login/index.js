import React, { useState } from 'react';
import {
  Button,
  useMediaQuery,
  FormControl,
  FormLabel,
  InputAdornment,
  Typography,
  Checkbox,
  FormControlLabel,
  Link,
} from '@mui/material';
import { DmTextfield, DmBox, DmCard } from '@gate/shared';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import backgroundImg from '../../../assets/images/login1.png';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { showToast } from '@gate/shared';
const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const isMobile = useMediaQuery('(max-width:600px)');

  const handleLogin = async (e) => {
    const loginResult = await login(username, password);
    // console.log('Logging in with:', { username, password });
    if (loginResult.status) {
      showToast('success', 'login Success!');
      navigate('/gate/con');
      // navigate('/gate/vehHome');
    } else {
      // Set error message
      showToast('error', 'Invalid username or password');
    }
  };
  return (
    <DmBox
      sx={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(to right, #f5f5f5, #e7e4e4)',
      }}
    >
      <DmBox
        sx={{
          width: isMobile ? '90%' : '60%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: '#fff',
          borderRadius: 5,
        }}
      >
        <DmBox
          sx={{
            width: isMobile ? '100%' : '50%',
            height: '450px',
            backgroundImage: `url(${backgroundImg})`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            display: isMobile ? 'none' : 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
        <DmCard
          sx={{
            width: isMobile ? '90%' : '400px',
            height: 'auto',
            padding: 5,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            borderRadius: 3,
            boxShadow: 0,
            bgcolor: '#fff',
          }}
        >
          <DmBox>
            <Typography
              variant="h5"
              sx={{ textAlign: 'center', fontWeight: 700, color: '#ff9800' }}
            >
              dataman
            </Typography>
            <Typography
              variant="body2"
              sx={{
                textAlign: 'center',
                fontWeight: 700,
                color: '#777',
                letterSpacing: 5,
              }}
            >
              ERP
            </Typography>
          </DmBox>

          {/* Username Field */}
          <FormControl fullWidth>
            <FormLabel sx={{ mb: 1, color: '#777' }}>User Name</FormLabel>
            <DmTextfield
              fullWidth
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon fontSize="small" sx={{ color: '#777' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 3,
                },
              }}
            />
          </FormControl>

          {/* Password Field */}
          <FormControl fullWidth>
            <FormLabel sx={{ mb: 1, color: '#777' }}>Password</FormLabel>
            <DmTextfield
              type="password"
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon fontSize="small" sx={{ color: '#777' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 3,
                },
              }}
            />
          </FormControl>

          {/* Remember Login & Recover Password */}
          <DmBox
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
            }}
          >
            <FormControlLabel
              control={<Checkbox size="small" sx={{ color: '#777' }} />}
              label="Remember login"
              sx={{ color: '#777', fontSize: 12 }}
            />
          </DmBox>

          {/* Login Button */}
          <Button
            variant="contained"
            onClick={handleLogin}
            sx={{
              bgcolor: '#749AAA',
              color: '#fff',
              width: '100%',
              borderRadius: 3,
              mx: 'auto',
              mt: 2,
              '&:hover': {
                bgcolor: '#779CAB',
              },
            }}
          >
            Login
          </Button>
        </DmCard>
      </DmBox>
    </DmBox>
  );
};

export default Login;
