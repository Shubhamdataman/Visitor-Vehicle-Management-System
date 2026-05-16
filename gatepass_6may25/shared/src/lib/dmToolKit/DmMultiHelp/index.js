import { DataGrid } from '@mui/x-data-grid';
import { useEffect, useRef, useState, useCallback } from 'react';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import { TextField, InputAdornment, IconButton } from '@mui/material';

const DmMultiHelp = ({
  value,
  setValue,
  label,
  required,
  columns,
  rows = [],
  setRows,
  setSelectedRow,
  fieldName,
  fetchRows,
  pageSize = 5,
  disabled,
  sx,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [fetchedRows, setFetchedRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchedRows, setSearchedRows] = useState(rows);
  const [isLast, setIsLast] = useState(false);
  const dataGridRef = useRef(null);
  const pageRef = useRef(0);
  const loadMoreData = useCallback(async () => {
    if (loading || isLast) return;
    setLoading(true);
    const tempData = await fetchRows(pageRef.current, pageSize, value);
    const newData = tempData?.content;
    console.log('newss', newData);
    setFetchedRows((prev) => [...prev, ...newData]);
    setRows((prev) => [...prev, ...newData]);
    setIsLast(tempData?.last);
    setLoading(false);
  }, [loading, isLast, value]);

  useEffect(() => {
    if (isOpen) {
      setIsLast(false);
      pageRef.current = 0; // Reset page on modal open
      setFetchedRows([]); // Clear previous data
      loadMoreData(); // Load the first page
    }
  }, [isOpen, value]);

  useEffect(() => {
    const attachScrollListener = () => {
      const dataGridElement = dataGridRef.current?.querySelector(
        '.MuiDataGrid-virtualScroller'
      );

      if (dataGridElement) {
        const handleScroll = (event) => {
          const { scrollTop, scrollHeight, clientHeight } = event.target;
          if (
            scrollTop + clientHeight >= scrollHeight - 1 &&
            !isLast &&
            !loading
          ) {
            pageRef.current += 1;
            loadMoreData();
          }
        };

        dataGridElement.addEventListener('scroll', handleScroll);
        return () =>
          dataGridElement.removeEventListener('scroll', handleScroll);
      }
    };

    if (isOpen) {
      attachScrollListener();
    }
  }, [isOpen, isLast, loadMoreData]);

  // ✅ Handle search input
  const handleSearch = (e) => {
    console.log('hjhghj', e.target.value);
    setValue(e.target.value);
    setIsOpen(true);
    pageRef.current = 0;
    // loadMoreData(e.target.value);
  };

  // ✅ Handle row click to select a value
  const handleRowClick = (params) => {
    console.log('pa', params.row);
    console.log('feet', fetchedRows);
    const selectedRow = fetchedRows.find((row) => row.code === params.id);

    if (selectedRow) {
      setValue(selectedRow);
      setIsOpen(false);
    }
    setSelectedRow(params.row);
  };

  return (
    <>
      {/* Search Input */}
      <TextField
        label={label}
        required={required}
        value={value}
        onChange={handleSearch}
        onClick={() => setIsOpen(!isOpen)}
        size="small"
        fullWidth
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  if (!disabled) setIsOpen(!isOpen);
                }}
                edge="end"
              >
                {isOpen ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{
          bgcolor: '#fff',
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            transition: 'all 0.2s ease-in-out',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#494368',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#494368',
            },
            '&.Mui-disabled': {
              backgroundColor: ' #F2F6F7',
              borderColor: ' #e0e0e0',
            },
          },
          '& .MuiInputLabel-root': {
            fontSize: 14,
            color: ' #555',
            '&.Mui-focused': {
              color: ' #555',
            },
            '&.Mui-disabled': {
              color: '#999',
            },
          },
          ...sx,
        }}
        disabled={disabled}
      />

      {/* Dropdown DataGrid */}
      {isOpen && (
        <div
          ref={dataGridRef}
          style={{
            height: 300,
            overflowY: 'auto',
            // position: 'absolute',
            // width: '100%',
          }}
        >
          <DataGrid
            columns={columns}
            onRowClick={handleRowClick}
            rows={fetchedRows.map((role) => ({ ...role, id: role.code }))}
            sx={{
              // position: 'relative',

              '& .MuiDataGrid-footerContainer': { display: 'none' },
              '& .MuiDataGrid-row': { backgroundColor: 'transparent' },
              '& .MuiDataGrid-cell': {
                borderRight: '1px solid rgba(224, 224, 224, 1)',
                display: 'flex',
                alignItems: 'center',
                borderBottom: 'none',
              },
              '& .MuiDataGrid-columnHeaderTitle': {
                fontWeight: 'bold',
                fontSize: '1rem',
              },
              '& .MuiDataGrid-scrollbar': {
                ariaHidden: 'false',
              },
            }}
            // initialState={{
            //   pagination: {
            //     paginationModel: { pageSize: 5 },
            //   },
            // }}
            noRowsOverlay={
              <div style={{ padding: '20px', textAlign: 'center' }}>
                No Data Found
              </div>
            }
            disableAutosize
            disableColumnResize
            disableColumnMenu
            disableColumnSorting
            disableDensitySelector
            disableRowSelectionOnClick
            disableMultipleRowSelection
          />
        </div>
      )}
    </>
  );
};

export default DmMultiHelp;
// import { DataGrid } from '@mui/x-data-grid';
// import {
//   useEffect,
//   useRef,
//   useState,
//   useCallback,
//   useMemo,
// } from 'react';
// import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
// import {
//   TextField,
//   InputAdornment,
//   IconButton,
//   CircularProgress,
//   Box,
// } from '@mui/material';

// const DmMultiHelp = ({
//   value,
//   setValue,
//   label,
//   required,
//   columns,
//   rows = [],
//   setRows,
//   setSelectedRow,
//   fetchRows,
//   pageSize = 5,
//   disabled,
//   sx,
// }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [fetchedRows, setFetchedRows] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [isLast, setIsLast] = useState(false);
//   const [searchText, setSearchText] = useState('');
//   const dataGridRef = useRef(null);
//   const pageRef = useRef(0);

//   const loadMoreData = useCallback(async () => {
//     if (loading || isLast) return;
//     setLoading(true);
//     const tempData = await fetchRows(pageRef.current, pageSize, searchText);
//     const newData = tempData?.content || [];
//     setFetchedRows((prev) => [...prev, ...newData]);
//     setRows((prev) => [...prev, ...newData]);
//     setIsLast(tempData?.last || false);
//     setLoading(false);
//   }, [fetchRows, loading, isLast, pageSize, searchText]);

//   useEffect(() => {
//     if (isOpen) {
//       pageRef.current = 0;
//       setFetchedRows([]);
//       setRows([]);
//       setIsLast(false);
//       loadMoreData();
//     }
//   }, [isOpen, searchText]);

//   useEffect(() => {
//     const attachScrollListener = () => {
//       const dataGridElement = dataGridRef.current?.querySelector(
//         '.MuiDataGrid-virtualScroller'
//       );

//       if (dataGridElement) {
//         const handleScroll = (event) => {
//           const { scrollTop, scrollHeight, clientHeight } = event.target;
//           if (
//             scrollTop + clientHeight >= scrollHeight - 1 &&
//             !isLast &&
//             !loading
//           ) {
//             pageRef.current += 1;
//             loadMoreData();
//           }
//         };

//         dataGridElement.addEventListener('scroll', handleScroll);
//         return () =>
//           dataGridElement.removeEventListener('scroll', handleScroll);
//       }
//     };

//     if (isOpen) {
//       const remove = attachScrollListener();
//       return remove;
//     }
//   }, [isOpen, isLast, loadMoreData]);

//   const handleSearch = (e) => {
//     setSearchText(e.target.value);
//     setIsOpen(true);
//   };

//   const handleRowClick = (params) => {
//     const selectedRow = fetchedRows.find((row) => row.code === params.id);
//     if (selectedRow) {
//       setValue(selectedRow);
//       setSelectedRow(selectedRow);
//       setIsOpen(false);
//     }
//   };

//   return (
//     <>
//       {/* Search Input */}
//       <TextField
//         label={label}
//         required={required}
//         value={searchText || (value?.city || '')}
//         onChange={handleSearch}
//         onClick={() => !disabled && setIsOpen(true)}
//         size="small"
//         fullWidth
//         InputProps={{
//           endAdornment: (
//             <InputAdornment position="end">
//               {loading && <CircularProgress size={20} />}
//               <IconButton
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   !disabled && setIsOpen((prev) => !prev);
//                 }}
//                 edge="end"
//               >
//                 {isOpen ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
//               </IconButton>
//             </InputAdornment>
//           ),
//         }}
//         sx={{
//           mb: 1,
//           '& .MuiOutlinedInput-root': {
//             borderRadius: 2,
//             transition: 'all 0.2s ease-in-out',
//             '&:hover .MuiOutlinedInput-notchedOutline': {
//               borderColor: '#494368',
//             },
//             '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
//               borderColor: '#494368',
//             },
//             '&.Mui-disabled': {
//               backgroundColor: ' #F2F6F7',
//               borderColor: ' #e0e0e0',
//             },
//           },
//           '& .MuiInputLabel-root': {
//             fontSize: 14,
//             color: ' #555',
//             '&.Mui-focused': {
//               color: ' #555',
//             },
//             '&.Mui-disabled': {
//               color: '#999',
//             },
//           },
//           ...sx,
//         }}
//         disabled={disabled}
//       />

//       {/* Dropdown DataGrid */}
//       {isOpen && (
//         <Box
//           ref={dataGridRef}
//           sx={{
//             height: 300,
//             overflowY: 'auto',
//             backgroundColor: 'white',
//             boxShadow: 1,
//             borderRadius: 1,
//             zIndex: 1000,
//           }}
//         >
//           <DataGrid
//             columns={columns}
//             onRowClick={handleRowClick}
//             rows={fetchedRows.map((row) => ({ ...row, id: row.code }))}
//             getRowId={(row) => row.code}
//             sx={{
//               '& .MuiDataGrid-footerContainer': { display: 'none' },
//               '& .MuiDataGrid-row': { backgroundColor: 'transparent' },
//               '& .MuiDataGrid-cell': {
//                 borderBottom: 'none',
//               },
//               '& .MuiDataGrid-columnHeaderTitle': {
//                 fontWeight: 'bold',
//                 fontSize: '1rem',
//               },
//             }}
//             hideFooter
//             disableColumnMenu
//             disableColumnSelector
//             disableRowSelectionOnClick
//           />
//         </Box>
//       )}
//     </>
//   );
// };

// export default DmMultiHelp;
