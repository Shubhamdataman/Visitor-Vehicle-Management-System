import { Box, Skeleton } from '@mui/material';
import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import VisitorGateCheckOut from '../pages/Transactions/VisitorGateCheckOut';
import Login from '../pages/Authentication/Login';
import CheckOutForm from '../pages/Transactions/VisitorGateCheckOut/CheckOutForm';
import Main from '../pages/Transactions/VisitorGatePass/Main';
import GatePass from '../pages/Transactions/VisitorGatePass/GatePass';
import VehicleMain from '../pages/Transactions/VehicleGatePass/VehicleMain';
import VehicleGateCheckOut from '../pages/Transactions/VehicleGateCheckOut';
import VehicleGatePass from '../pages/Transactions/VehicleGatePass';
import VehicleCheckOutForm from '../pages/Transactions/VehicleGateCheckOut/VehicleCheckOutForm';
import VisReceipt from '../pages/Transactions/VisitorGatePass/VisReceipt';
import VehReceipt from '../pages/Transactions/VehicleGatePass/VehReceipt';
import AdminDashboard from '../pages/AdminDashboard';
import ProtectedRoute from './ProtectedRoute';

export default function AppRoutes() {
  /** Gate Module */
  const VisitorGatePass = lazy(() =>
    import('../pages/Transactions/VisitorGatePass')
  );
  const FallbackSkeleton = () => (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: 2,
        backgroundColor: '#f4f6f8',
      }}
    >
      <Skeleton
        variant="rectangular"
        animation="wave"
        width="90%"
        height="20%"
      />
      <Skeleton
        variant="rectangular"
        animation="wave"
        width="90%"
        height="20%"
      />
      <Skeleton
        variant="rectangular"
        animation="wave"
        width="90%"
        height="20%"
      />
      <Skeleton
        variant="rectangular"
        animation="wave"
        width="90%"
        height="20%"
      />
    </Box>
  );
  return (
    <Suspense fallback={<FallbackSkeleton />}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          {/* <Route element={<ProtectedRoute />}> */}
            <Route path="/gate/VisHome" element={<Main />} />
            <Route path="/gate/visitorgatepass" element={<VisitorGatePass />} />
            <Route path="/gate/checkout" element={<VisitorGateCheckOut />} />
            <Route path="/gate/checkoutform/:id" element={<CheckOutForm />} />
            <Route path="/vis/receipt" element={<VisReceipt />} />
            <Route path="/gate/vehHome" element={<VehicleMain />} />
            <Route path="/gate/vehiclegatepass" element={<VehicleGatePass />} />
            <Route
              path="/gate/vehicleCheckout"
              element={<VehicleGateCheckOut />}
            />
            <Route
              path="/gate/vehCheckoutform/:id"
              element={<VehicleCheckOutForm />}
            />
            <Route path="/veh/receipt" element={<VehReceipt />} />
            <Route path="/admin" element={<AdminDashboard />} />
          {/* </Route> */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}
