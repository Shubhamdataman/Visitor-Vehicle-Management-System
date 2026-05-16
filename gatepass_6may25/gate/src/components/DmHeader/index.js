import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box,
  Menu,
  Divider,
  MenuItem,
  useMediaQuery,
  useTheme,
  darken,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useNavigate } from 'react-router-dom';
// import { KeyOutlined, Logout, Settings } from "@mui/icons-material";
import { useAuth } from '../../context/AuthContext';
import { showToast } from '../../../../shared/src';
import companylogo from '../../assets/images/logo.png';
const DmHeader = ({ onMenuClick }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const navigate = useNavigate();
  const { setIsAuthenticated, authData, logout } = useAuth();
  console.log('authData', authData.userType);
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [openDialog, setOpenDialog] = useState(false);
  const handleClick = () => {
    setOpenDialog(true); // Show the confirmation dialog
  };
  const handleCloseDialog = () => {
    setOpenDialog(false); // Close the dialog without logging out
  };
  // const handleMenuClose = () => {
  //   setAnchorEl(null);
  // };

  // const handleLogoutHandler = () => {
  //   handleMenuClose();
  //   setIsAuthenticated(false);

  //   // navigate(`/login/${authData.userType}`);
  //   window.location.href = "https://sceh.net/";
  //   showToast("success", "Logout Success!");
  // };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: 'rgb(255, 244, 244)',
        // bgcolor: "#FF8A3C",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          paddingBottom: '5px',
          paddingTop: '5px',
        }}
      >
        {/* <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontSize: isMobile ? "16px" : "20px",
            cursor: "pointer",
          }}
        >
          Dataman Payment System
        </Typography> */}
        <Box
          component="img"
          src={companylogo}
          sx={{
            height: '54px',
          }}
        ></Box>
        <Box>
          <IconButton
            color={'inherit'}
            sx={{ color: '#b82228' }}
            onClick={handleClick}
          >
            <LogoutIcon />
          </IconButton>
        </Box>
        {/* <Box>
          <ThemeToggle />
        </Box> */}
        {/* <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            sx: {
              mt: 1,
              boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
              "& .MuiAvatar-root": {
                width: 32,
                height: 32,
                mr: 1,
              },
              "&::before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                right: 16,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY999(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          }}
        >
          <MenuItem>
            <Avatar
              sx={{
                bgcolor: theme.palette.primary.default,
                color: "white",
                width: 32,
                height: 32,
              }}
            />
            {"Profile"}
          </MenuItem>
          <Divider />
          {menuItems.map((item, index) => (
            <MenuItem
              key={index}
              onClick={item.onClick}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                ...item.sx,
              }}
            >
              {item.icon}
              <Typography
                sx={{ color: darken(theme.palette.primary.main, 0.8) }}
              >
                {item.label}
              </Typography>
            </MenuItem>
          ))}
        </Menu> */}
      </Toolbar>
      <Dialog
        open={openDialog}
        // onClose={handleCloseDialog}
        aria-labelledby="logout-dialog-title"
        aria-describedby="logout-dialog-description"
        sx={{ backdropFilter: 'blur(2px)' }}
      >
        <DialogTitle
          id="logout-dialog-title"
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          <WarningIcon sx={{ color: 'warning.main', mr: 1 }} />
          <Typography variant="h6" component="span">
            Are you sure you want to logout?
          </Typography>
        </DialogTitle>

        <DialogContent>
          <Divider sx={{ mb: 2 }} />
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleCloseDialog}
            color="secondary"
            variant="outlined"
            sx={{
              borderRadius: '4px',
              color: '#BD1B11FF',
              borderColor: '#BD1B11FF',
            }}
          >
            Cancel
          </Button>
          <Button
            // onClick={handleLogoutHandler}
            onClick={() => {
              logout();
            }}
            color="primary"
            variant="contained"
            sx={{
              borderRadius: '4px',
              ':hover': { bgcolor: '#3c3950', color: 'white' },
            }}
          >
            Ok
          </Button>
        </DialogActions>
      </Dialog>
    </AppBar>
  );
};

export default DmHeader;
