import { Button } from '@mui/material';
import React from 'react';

function DmButton({
  variant,
  fullWidth,
  sx,
  type,
  onClick,
  size,
  children,
  disabled,
}) {
  return (
    <Button
      variant={variant}
      fullWidth={fullWidth}
      sx={{
        backgroundColor: '#5866B0',
        color: '#fff',
        borderRadius: '16px',
        '&:hover': {
          backgroundColor: '#4E5DA6',
        },
        ...sx,
      }}
      type={type}
      onClick={onClick}
      size={size}
      disabled={disabled}
    >
      {children}
    </Button>
  );
}

export default DmButton;
