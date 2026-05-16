import React, { useState } from 'react';
import {
  Box,
  IconButton,
  Card,
  CardContent,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const DMDataGrid = ({ columns, rows, actions, onRowClick }) => {
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });

  const isMobile = useMediaQuery('(max-width: 768px)'); // Detect mobile view

  const handlePaginationChange = (newModel) => {
    setPaginationModel(newModel);
  };

  const enhancedColumns = actions
    ? [
        ...columns,
        {
          field: 'actions',
          headerName: 'Actions',
          flex: 1,
          renderCell: (params) => (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {actions.map((action, index) => (
                <IconButton
                  key={index}
                  onClick={() => action.onClick(params.row)}
                  disabled={action.disabled?.(params.row)}
                >
                  {action.icon}
                </IconButton>
              ))}
            </Box>
          ),
        },
      ]
    : columns;

  return (
    <Box sx={{ minHeight: 400 }}>
      {isMobile ? (
        // Mobile View - Render Cards
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {rows.map((row, index) => (
            <Card
              key={row.id}
              sx={{
                p: 2,
                boxShadow: 3,
                cursor: onRowClick ? 'pointer' : 'default',
              }}
              onClick={() => onRowClick && onRowClick(row)} // Call onRowClick if provided
            >
              <CardContent>
                {columns.map(
                  (col) =>
                    col.field !== 'actions' && (
                      <Typography key={col.field} variant="body2">
                        <strong>{col.headerName}:</strong> {row[col.field]}
                      </Typography>
                    )
                )}
                {/* Actions in Mobile View */}
                {actions && (
                  <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                    {actions.map((action, index) => (
                      <IconButton
                        key={index}
                        onClick={() => action.onClick(row)}
                        disabled={action.disabled?.(row)}
                      >
                        {action.icon}
                      </IconButton>
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      ) : (
        // Desktop View - Render DataGrid
        <DataGrid
          rows={rows}
          columns={enhancedColumns}
          getRowId={(row) => row.id}
          onRowClick={(params) => onRowClick && onRowClick(params.row)}
          pageSizeOptions={[5, 10, 40, 50]}
          paginationModel={paginationModel}
          onPaginationModelChange={handlePaginationChange}
          pagination
          getRowClassName={(params) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? 'even-row' : 'odd-row'
          }
          sx={{
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#97cfe0 !important',
              fontWeight: 'bold',
            },
            '& .MuiDataGrid-cell': {
              outline: 'none',
              fontSize: 'smaller',
            },
            '& .MuiDataGrid-root': {
              border: 'none',
            },
            '& .even-row': {
              backgroundColor: '#f9f9f9',
            },
            '& .odd-row': {
              backgroundColor: '#e0e0e0',
            },
            '& .MuiDataGrid-footerContainer': {
              backgroundColor: '#fcfcfc',
              fontWeight: 'bold',
            },
          }}
          disableColumnFilter
          disableColumnMenu
          disableColumnSelector
          disableColumnResize
          disableColumnSorting
        />
      )}
    </Box>
  );
};

export default DMDataGrid;
