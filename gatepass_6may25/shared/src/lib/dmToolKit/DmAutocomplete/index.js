import { Autocomplete } from '@mui/material';
import React from 'react';

const DmAutocomplete = ({
  size,
  options,
  getOptionLabel,
  value,
  onChange,
  renderInput,
  required,
  sx,
  disabled,
}) => {
  return (
    <Autocomplete
      size={'small'}
      sx={{ bgcolor: '#fff', ...sx }}
      options={options}
      getOptionLabel={getOptionLabel}
      value={value}
      onChange={onChange}
      renderInput={renderInput}
      required={required}
      disabled={disabled}
    />
  );
};

export default DmAutocomplete;
