// DistrictAutocomplete.js
import React, { useEffect, useRef, useState } from 'react';
import { Autocomplete, TextField, CircularProgress } from '@mui/material';
import axios from 'axios';
// import { useAuth } from "../../../../Context/AuthContext";
// import CryptoJS from "crypto-js";
// import { decryptData } from "../../../../Utilities/cryptoUtils";
const PartyAutocomplete = ({
  label,
  value,
  onChange,
  error,
  disabled,
  stateCode,
  onBlur,
  sx,
  newValue,
  required,
}) => {
  const apiURL = process.env.REACT_APP_BASE_URL;

  // const { authData } = useAuth();
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [districtPageIndex, setDistrictPageIndex] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  // const secretKey = CryptoJS.enc.Base64.parse(authData?.secret_key?.encoded);
  const openRef = useRef(false);
  const handleOpen = () => {
    if (!openRef.current && districts.length === 0) {
      openRef.current = true;
      setDistrictPageIndex(0); // Reset page index on ope n
      fetchDistricts(0); // Load first page
    }
  };
  // const {event, newValue} = onChange;

  const handleClose = () => {
    openRef.current = false; // Reset when closed
    setDistricts([]);
  };

  const handleScroll = (event) => {
    const bottom =
      event.target.scrollHeight - event.target.scrollTop ===
      event.target.clientHeight;
    if (!bottom && !loading && hasMore) {
      setDistrictPageIndex((prevPage) => prevPage + 1);
    }
  };

  useEffect(() => {
    if (districtPageIndex > 0) {
      fetchDistricts(districtPageIndex);
    }
  }, [districtPageIndex]);

  const fetchDistricts = async (pageIndex, target) => {
    setLoading(true);
    // let token = authData.token;
    try {
      const response = await axios.get(
        // apiURL + `cities?stateCode=${stateCode}&page=${pageIndex}&size=10`
        // apiURL +
        //   `cities-name?stateCode=${stateCode}&namePrefix=${
        //
        //   }&page=${pageIndex}&size=10`

        `http://192.168.6.7:8080/api/v1/suppliers?category=gate&page=${pageIndex}&size=10&search=${
          target || ''
        }`
      );
      // const decryptedData = decryptData(
      //   response?.data?.encryptedResponse,
      //   secretKey
      // );
      const resData = response?.data?.content;

      if (Array.isArray(resData)) {
        console.log('rerere', resData);
        const existingDistrictCodes = new Set(districts.map((d) => d.code));
        const newDistricts = resData.filter(
          (district) => !existingDistrictCodes.has(district.code)
        );

        if (newDistricts.length > 0) {
          setDistricts((prevOptions) => [...prevOptions, ...newDistricts]);
        }

        setHasMore(!resData.last);
      }
    } catch (error) {
      console.error('Error fetching districts:', error);
    } finally {
      setLoading(false);
    }
  };
  const checkError = () => {
    console.log('errrrr', error);
    return error;
  };

  return (
    <Autocomplete
      disabled={disabled}
      openOnFocus
      sx={{ bgcolor: '#fff', ...sx }}
      onChange={onChange}
      value={value}
      onOpen={handleOpen}
      onClose={handleClose}
      options={districts}
      getOptionLabel={(option) => option.name || ''}
      loading={loading}
      ListboxProps={{ onScroll: handleScroll }}
      renderInput={(params) => (
        <TextField
          autoComplete="off"
          {...params}
          label={label || 'In Gate No.'}
          required={required}
          helperText=""
          error={error ? true : false}
          onBlur={onBlur}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? (
                  <CircularProgress color="inherit" size={20} />
                ) : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
      size="small"
      onKeyDown={(e) => {
        fetchDistricts(districtPageIndex, e.target.value);
      }}
    />
  );
};

export default PartyAutocomplete;
