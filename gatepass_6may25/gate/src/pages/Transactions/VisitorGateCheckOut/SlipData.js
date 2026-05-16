import React, { useState } from 'react';
import { Box, Typography, useMediaQuery } from '@mui/material';
import { DmTextfield, showToast, DmButton } from '../../../../../shared/src';
import { useNavigate } from 'react-router-dom';

const SlipData = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    slipNo: '',
  });
  const isMobile = useMediaQuery('(max-width:900px)');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const isFormValid = () => {
    return formData.slipNo;
  };
  const handleSubmit = () => {
    if (!isFormValid()) {
      showToast('error', 'Please fill Slip Number.');
      return;
    }

    navigate(`/gate/checkoutform/${formData.slipNo}`);
  };
  return (
    <>
      <Typography sx={{ fontSize: 20 }}>Slip Number to Check Out</Typography>
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'center',
          minHeight: 0,
          overflow: 'auto',
          gap: 2,
          width:'100%',
          marginTop: '10px',
          paddingTop: '10px',
        }}
      >
        <DmTextfield
          sx={{
            width: {
              xs: '80%',
              sm: '80%',
              md: '60%',
            },
          }}
          label="Enter Slip Number"
          name="slipNo"
          required={true}
          value={formData.slipNo}
          onChange={handleChange}
          
        />
        <DmButton
          onClick={handleSubmit}
          variant="contained"
          sx={{
            width: { xs: '100%', sm: '80%', md: '60%' },
            borderRadius: '4px',
          }}
        >
          Submit
        </DmButton>
      </Box>
    </>
  );
};

export default SlipData;
