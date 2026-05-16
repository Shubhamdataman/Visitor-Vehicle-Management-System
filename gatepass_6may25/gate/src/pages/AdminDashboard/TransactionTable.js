import React from 'react';
import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
const DesktopDataGrid = ({
  rows,
  rowCount,
  page,
  setPage,
  pageSize,
  setPageSize,
}) => {
  console.log('ROWS', rows);
  const columns = [
    { field: 'gatePassNo', headerName: 'Gate Pass No.', flex: 1.6 },
    { field: 'gateInDate', headerName: 'In-Date', flex: 1.3 },
    { field: 'gateInTime', headerName: 'In-Time', flex: 0.8 },
    { field: 'gateOutDate', headerName: 'Out-Date', flex: 1.3 },
    { field: 'gateOutTime', headerName: 'Out-Time', flex: 0.8 },
    { field: 'visitorName', headerName: 'Visitor Name', flex: 1.5 },
    { field: 'visitorAddress', headerName: 'Address', flex: 1.8 },
    { field: 'visitorMobile', headerName: 'Mobile', flex: 1.2 },
    { field: 'vehicleTypeName', headerName: 'Vehicle Type', flex: 1 },
    { field: 'employeeName', headerName: 'Person To Meet', flex: 1.3 },
    { field: 'vehicleNumber', headerName: 'Vehicle No.', flex: 0.8 },
    { field: 'purpose', headerName: 'Purpose', flex: 1 },
  ];

  return (
    <DataGrid
      rows={rows}
      columns={columns}
      getRowId={(row) => row.docId}
      pagination
      paginationModel={{ page, pageSize }}
      onPaginationModelChange={(model) => {
        console.log('onPaginationModelChange', model);
        setPage(model.page);
        setPageSize(model.pageSize);
      }}
      paginationMode="server"
      rowCount={rowCount}
      pageSizeOptions={[5, 10, 20]}
      getRowClassName={(params) => {
        return params.indexRelativeToCurrentPage % 2 === 0
          ? 'even-row'
          : 'odd-row';
      }}
      sx={{
        '& .MuiDataGrid-columnHeaders': {
          backgroundColor: '#7b88c7 !important', // Change footer background color
          color: 'white',
          fontWeight: 'bold',
        },
        '& .MuiDataGrid-columnHeader': {
          backgroundColor: '#7b88c7 !important',
          color: 'white',
          textAlign: 'center',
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
        '& .MuiDataGrid-root': {
          border: 'none',
        },
        '& .even-row': {
          backgroundColor: '#eeeff7',
        },
        '& .odd-row': {
          backgroundColor: '#fff',
        },
        '& .MuiDataGrid-footerContainer': {
          backgroundColor: '#d1d6f2 !important', // Change footer background color
          color: 'white', // Change footer text color
          fontWeight: 'bold',
        },
        '& .MuiTablePagination-root': {
          color: '#444',
        },
        '& .MuiSvgIcon-root': {
          color: '#444',
        },
        '& .MuiTablePagination-actions .Mui-disabled': {
          color: '#444',
        },
      }}
      disableColumnFilter
      disableColumnMenu
      disableColumnSelector
      disableColumnResize
      disableColumnSorting
    />
  );
};

export default DesktopDataGrid;
