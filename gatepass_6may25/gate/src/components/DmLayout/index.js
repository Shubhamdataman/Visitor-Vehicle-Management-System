import { Box, useTheme } from '@mui/material';
// import DmHeader from '../DmHeader';
import { useDevice } from '../../context/DeviceContext';
import DmHeader from '../DmHeader';

const DmLayout = ({ children, bgImg }) => {
  const { isMobile } = useDevice();
  const theme = useTheme();
  const HEADER_HEIGHT = isMobile ? 56 : 64; // Mobile me header nahi dikhana

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 283.5 19.6"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: '0px',
          left: '0px',
          transform: 'rotate(-180deg)',
          zIndex: '1',
        }}
      >
        <path
          style={{ opacity: '0.33', fill: 'rgb(234, 104, 96)' }}
          d="M0 0L0 18.8 141.8 4.1 283.5 18.8 283.5 0z"
        ></path>
        <path
          style={{ opacity: '0.33', fill: 'rgb(234, 104, 96)' }}
          d="M0 0L0 12.6 141.8 4 283.5 12.6 283.5 0z"
        ></path>
        <path
          style={{ opacity: '0.33', fill: 'rgb(234, 104, 96)' }}
          d="M0 0L0 6.4 141.8 4 283.5 6.4 283.5 0z"
        ></path>
        <path
          style={{ fill: 'rgb(234, 104, 96)' }}
          d="M0 0L0 1.2 141.8 4 283.5 1.2 283.5 0z"
        ></path>
      </svg>
      <DmHeader />

      <Box
        sx={{
          flexGrow: 1,
          position: 'absolute',
          top: HEADER_HEIGHT + 10 + 'px',
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: isMobile
            ? `calc(100vh - ${HEADER_HEIGHT + 37}px)`
            : `calc(100vh - ${HEADER_HEIGHT + 87}px)`,
          backgroundImage: `url(${bgImg})`,
          backgroundSize: isMobile ? 'contain' : 'cover',
          objectFit: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          overflow: 'auto',
          // backgroundAttachment: "fixed", // Background scroll fix
          // minHeight: "100vh",
          backgroundColor: theme.palette.background.default,
          mb: 2,
        }}
      >
        <Box
          sx={{
            p: 2,

            width: '100%',
            height: '100%',
            marginBottom: '111px',

            // display: "flex",
            // flexDirection: "column",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default DmLayout;
