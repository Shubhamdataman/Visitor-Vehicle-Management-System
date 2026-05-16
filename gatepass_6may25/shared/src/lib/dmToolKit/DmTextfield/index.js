import React from 'react';
import { TextField } from '@mui/material';

const DmTextfield = ({
  name,
  label,
  variant,
  fullWidth,
  sx,
  size,
  value,
  onChange,
  onBlur,
  error,
  helperText,
  onKeyDown,
  disabled,
  required,
  inputProps,
  InputProps,
  type,
  InputLabelProps,
  onClick,
  inputRef,
}) => {
  return (
    <TextField
      label={label}
      name={name}
      type={type}
      variant={variant || 'outlined'}
      fullWidth={true}
      sx={{ bgcolor: '#fff', ...sx }}
      size="small"
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={error}
      helperText={helperText}
      onKeyDown={onKeyDown}
      disabled={disabled}
      required={required}
      autoComplete="off"
      inputProps={inputProps}
      InputProps={InputProps}
      InputLabelProps={InputLabelProps}
      onClick={onClick}
      inputRef={inputRef}
    />
  );
};

export default DmTextfield;
