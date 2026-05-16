import React, { useState } from 'react';
import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';

const VehCheckOutTable = ({ details }) => {
  const navigate = useNavigate();
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  const handleRowClick = (params) => {
    const { id, checkIn } = params.row;

    navigate('/gate/vehCheckoutform/1', {
      state: {
        id: id,
        date: checkIn,
      },
    });
  };

  const handlePaginationChange = (newModel) => {
    setPaginationModel(newModel); // Update pagination model state
  };

  const columns = [
    { field: 'id', headerName: 'ID_No.', flex: 0.5 },
    { field: 'name', headerName: 'Name', flex: 2 },
    { field: 'mobile', headerName: 'Mobile', flex: 1 },
    { field: 'purpose', headerName: 'Purpose', flex: 1 },
    { field: 'checkIn', headerName: 'Check-In Time', flex: 1 },
  ];

  return (
    <Box sx={{ width: 1050, minHeight: 400 }}>
      <DataGrid
        rows={details}
        columns={columns}
        getRowId={(row) => row.id}
        onRowClick={handleRowClick}
        pageSizeOptions={[5, 10, 40, 50]}
        paginationModel={paginationModel}
        onPaginationModelChange={handlePaginationChange}
        pagination
        sx={{
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#c1853b45 !important',
          },
          '& .MuiDataGrid-root': {
            border: 'none',
          },
          '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 600,
            fontSize: 'smaller',
            textWrap: 'balance',
          },
          '& .MuiDataGrid-cell': {
            outline: 'none',
            fontSize: 'smaller',
          },
          '& .even-row': {
            backgroundColor: '#f9f9f9',
          },
          '& .odd-row': {
            backgroundColor: '#e0e0e0',
          },
          '& .Mui-selected': {
            backgroundColor: 'inherit', // Default selection style for non-leader rows
          },

          '& .non-leader-cell': {
            backgroundColor: '#f5f5f5', // Default background for non-leader cells
          },
          // Right-align text only for the "Guest Name" column in non-leader rows
          "& .non-leader-row .MuiDataGrid-cell[data-field='roomNo']": {
            textAlign: 'right', // Right align the guestName column in non-leader rows
          },
        }}
        disableColumnFilter
        disableColumnMenu
        disableColumnSelector
        disableColumnResize
        disableColumnSorting
      />
    </Box>
  );
};

export default VehCheckOutTable;
