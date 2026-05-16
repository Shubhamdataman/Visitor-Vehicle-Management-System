import React, { createContext, useContext, useEffect, useState } from 'react';
import { useTheme, useMediaQuery } from '@mui/material';

const DeviceContext = createContext();

export const DeviceProvider = ({ children }) => {
  const theme = useTheme();
  const [isMobile, setIsMobile] = useState(false);

  const matches = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    setIsMobile(matches);
  }, [matches]);

  return (
    <DeviceContext.Provider value={{ isMobile }}>
      {children}
    </DeviceContext.Provider>
  );
};

// Custom Hook for Accessing DeviceContext
export const useDevice = () => useContext(DeviceContext);
