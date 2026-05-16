import { ToastContainer } from 'react-toastify';
import { AuthProvider } from '../context/AuthContext';
import AppRoutes from '../routes/AppRoutes';
import { DeviceProvider } from '../context/DeviceContext';
export function App() {
  return (
    <AuthProvider>
      <DeviceProvider>
        <AppRoutes />
        <ToastContainer />
      </DeviceProvider>
    </AuthProvider>
  );
}
export default App;
