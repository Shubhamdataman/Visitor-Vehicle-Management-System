import React from 'react';

import * as XLSX from 'xlsx';
import { Box } from '@mui/material';
import axios from 'axios';
import { showToast, DmTextfield, DmButton } from '../../../../shared/src';
import { useAuth } from '../../context/AuthContext';
import { decryptData } from '../../../../shared/src';
import CryptoJS from 'crypto-js';
const DateExcel = ({
  selectedType,
  donationFromDate,
  setDonationFromDate,
  donationToDate,
  setDonationToDate,
  patientFromDate,
  setPatientFromDate,
  patientToDate,
  setPatientToDate,
}) => {
  const BaseUrl = 'http://192.168.6.7:8080/api/v1/';
  const { authData, setAuthData } = useAuth();
  // const secretKey = CryptoJS.enc.Base64.parse(authData?.secret_key?.encoded);

  const fetchDonationTransactions = async () => {
    try {
      const response = await axios.get(
        `${BaseUrl}visitor-gate-pass-register-xlh?fromDate=${donationFromDate}&toDate=${donationToDate}`
        // {
        //   headers: { authKey: authData?.authKey },
        // }
      );
      // const newKey = response.headers['authkey']?.toString();
      // if (newKey && authData?.authKey !== newKey) {
      //   setAuthData((prev) => ({ ...prev, authKey: newKey }));
      // }

      // let decryptedData = decryptData(response?.data?.data, secretKey);

      if (response.data && response.data?.length > 0) {
        console.log('RD', response.data);
        const filteredData = response.data?.map((item) => ({
          GatePass_No: item.gatePassNo,
          In_Date: item.gateInDate,
          In_Time: item.gateInTime,
          Out_Date: item.gateOutDate,
          Out_Time: item.gateOutTime,
          In_Gate: item.inGateName,
          Out_Gate: item.outGateName,
          Visitor_Name: item.visitorName,
          Visitor_Address: item.visitorAddress,
          Visitor_Mobile: item.visitorMobile,
          Person_To_Meet: item.employeeName,
          Purpose: item.purpose,
          Vehicle: item.vehicleTypeName,
          Vehicle_No: item.vehicleNumber,
          Organization: item.organization,
          visitor_City: item.visitorCity,
          IdentificationType: item.identificationType,
          GateOutBy: item.gateOutBy,
        }));
        console.log('FDgaghjchjvhjvhjvchjv', filteredData);
        const ws = XLSX.utils.json_to_sheet(filteredData);
        ws['!cols'] = [
          { wch: 20 },
          { wch: 22 },
          { wch: 20 },
          { wch: 16 },
          { wch: 16 },
          { wch: 30 },
          { wch: 30 },
          { wch: 12 },
          { wch: 16 },
          { wch: 16 },
          { wch: 20 },
          { wch: 17 },
          { wch: 17 },
          { wch: 20 },
          { wch: 20 },
          { wch: 17 },
          { wch: 20 },
          { wch: 20 },
        ];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Filtered Data');
        XLSX.writeFile(wb, 'Visitor_Info.xlsx');
      } else {
        showToast('info', 'No Record Found');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      showToast('Failed to fetch data from API.');
    }
  };
  const fetchPatientTransactions = async () => {
    try {
      const response = await axios.get(
        `${BaseUrl}gate-entry-register-xlh?fromDate=${patientFromDate}&toDate=${patientToDate}`
        // {
        //   headers: { authKey: authData?.authKey },
        // }
      );
      // const newKey = response.headers['authkey']?.toString();
      // if (newKey && authData?.authKey !== newKey) {
      //   setAuthData((prev) => ({ ...prev, authKey: newKey }));
      // }

      // let decryptedData = decryptData(response?.data?.data, secretKey);

      if (response.data && response.data?.length > 0) {
        const filteredData = response.data?.map((item) => ({
          GatePass_No: item.gatePassNo,
          In_Date: item.gateInDate,
          In_Time: item.gateinTime,
          Out_Date: item.gateOutDate,
          Out_Time: item.gateOutTime,
          party: item.partyName,
          Transporter: item.transporterName,
          Ref_No: item.refNo,
          Ref_Date: item.refDate,
          In_Gate: item.inGateName,
          Out_Gate: item.outGateName,
          Driver_Name: item.driver,
          purpose: item.purpose,
          vehicle: item.vehicleName,
          vehicle_No: item.vehicleNumber,
          docGrossWt: item.docGrossWt,
          docTareWt: item.docTareWt,
          docNetWt: item.docNetWt,
          unitCode: item.unitCode,
          gateOutBy: item.gateOutBy,
        }));
        const ws = XLSX.utils.json_to_sheet(filteredData);
        ws['!cols'] = [
          { wch: 15 },
          { wch: 20 },
          { wch: 15 },
          { wch: 30 },
          { wch: 15 },
          { wch: 20 },
          { wch: 30 },
          { wch: 30 },
          { wch: 20 },
          { wch: 15 },
          { wch: 20 },
          { wch: 15 },
          { wch: 30 },
          { wch: 15 },
          { wch: 20 },
          { wch: 30 },
          { wch: 30 },
          { wch: 20 },
          { wch: 15 },
          { wch: 20 },
        ];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Filtered Data');
        XLSX.writeFile(wb, 'Vehicle_Info.xlsx');
      } else {
        showToast('info', 'No Record Found');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Failed to fetch data from API.');
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        width: '100%',
      }}
    >
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          gap: 2,
          '@media (max-width:430px)': {
            flexDirection: 'column',
          },
          '@media (min-width:600px)': {
            flexDirection: 'row',
          },
        }}
      >
        <DmTextfield
          label="From Date"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={
            selectedType === 'donation' ? donationFromDate : patientFromDate
          }
          onChange={(e) =>
            selectedType === 'donation'
              ? setDonationFromDate(e.target.value)
              : setPatientFromDate(e.target.value)
          }
        />
        <DmTextfield
          label="To Date"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={selectedType === 'donation' ? donationToDate : patientToDate}
          onChange={(e) =>
            selectedType === 'donation'
              ? setDonationToDate(e.target.value)
              : setPatientToDate(e.target.value)
          }
        />
      </Box>
      <DmButton
        variant="contained"
        onClick={
          selectedType === 'donation'
            ? fetchDonationTransactions
            : fetchPatientTransactions
        }
        sx={{
          textTransform: 'none',
          bgcolor: '#5866B0',
          width: '100%',
        }}
      >
        {/* {selectedType === 'donation' ? 'Visitor' : 'Vehicle'} */}
        Generate Excel
      </DmButton>
    </Box>
  );
};

export default DateExcel;
