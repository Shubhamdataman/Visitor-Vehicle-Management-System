// AuthContext.js
import axios from 'axios';
import React, { createContext, useState, useContext, useRef } from 'react';
// import {
//   getServerDateTime,
//   getServerTimestamp,
//   getServerTimestampLong,
// } from '../utilities/dateUtils';

// import { useNavigate } from 'react-router-dom';
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  //   const navigate = useNavigate();
  const ApiUrl = 'http://192.168.6.7:8080/api/v1';
  const loginAPI = `${ApiUrl}/login`;
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authData, setAuthData] = useState({
    userName: '',
    token: null,
    role: '',
    // authKey: null,
    // userName: '',
  });
  console.log(authData);

  const eventSourceRef = useRef(null);

  const login = async (userName, password) => {
    let payload = {
      userName: userName,
      password: password,
    };

    try {
      const res = await axios.post(loginAPI, payload);
      let resData = res.data.data;

      let jwtToken = resData.token;
      // let status = res.data?.status;
      if (res.status === 200) {
        let data = {
          userName: resData.user_Name,
          token: `Bearer ${jwtToken}`,
          role: resData.role,
          //   secret_key: resData.secretKey,
          //   authKey: res.headers['authkey'],
        };

        setAuthData(data);
        setIsAuthenticated(true);
        // callStreamApi(data);
        return { data: data, status: true };
      } else {
        setIsAuthenticated(false);

        return {
          status: false,
        };
      }
    } catch (error) {
      return {
        status: false,
      };
    } finally {
    }
  };

  // Function to log out
  //   const logoutUser = async (type) => {
  //     try {
  //       const response = await axios.delete(
  //         `${ApiUrl}/api/v1/logout?userName=${authData.userName}`
  //       );
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   const logout = () => {
  //     setIsAuthenticated(false);
  //     // setUsername(null);
  //     // localStorage.removeItem("userName"); // Clear username from local storage
  //     showToast('success', 'Logout Success');
  //     logoutUser();
  //     navigate('/login');
  //     setAuthData({ token: null, secret_key: '', authKey: null, userName: '' });

  //     if (eventSourceRef.current) {
  //       eventSourceRef.current.close();
  //       // console.log("EventSource closed during logout.");
  //       eventSourceRef.current = null;
  //     }
  //   };
  //   const callStreamApi = async (data) => {
  //     // let { userName } = data;

  //     // Close any existing EventSource to avoid duplicate listeners
  //     if (eventSourceRef.current) {
  //       eventSourceRef.current.close();
  //       // console.log("Previous EventSource closed.");
  //     }

  //     try {
  //       const eventSource = new EventSource(
  //         `${ApiUrl}/api/v1/subscribe?userName=${data.userName}`
  //       );
  //       // baseUrl + "subscribe?userId=" + userName
  //       // console.log("eve", eventSource);
  //       eventSourceRef.current = eventSource;
  //       // console.log("EventSource opened.");
  //       eventSource.addEventListener('token-update', (event) => {
  //         // console.log("Token-update event:", event?.data);
  //         if (event?.data === 'Logout') {
  //           // logout("otherUserLoggedIn")
  //           logout();
  //           eventSource.close();
  //         }
  //       });
  //       eventSource.onerror = (error) => {
  //         console.error('EventSource error:', error);
  //         eventSource.close();
  //       };

  //       // Cleanup on component unmount
  //       return () => {
  //         eventSource.close();
  //         // console.log("Connection to server closed.");
  //       };
  //     } catch (error) {
  //       console.error('Error setting up EventSource:', error);
  //     }
  //   };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        authData,
        setAuthData,
        login,
        // logout,
        // getServerDateTime,
        // getServerTimestamp,
        // getServerTimestampLong,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
