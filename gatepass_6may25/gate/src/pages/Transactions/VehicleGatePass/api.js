import axios from 'axios';

const apiUrl = 'http://192.168.6.7:8080/api/v1';

// ✅ Reusable API request function with error handling
const apiRequest = async (method, endpoint, options = {}, data = null) => {
  try {
    const { params = {}, headers = {} } = options;
    const response = await axios({
      method,
      url: `${apiUrl}${endpoint}`,
      params,
      data,
      headers,
    });

    if (response?.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.error(
      `API Error (${method.toUpperCase()} ${endpoint}):`,
      error.message
    );
    throw error; // Re-throw for higher-level handling
  }
};

// ✅ Map cityCode and cityName to code and city
const mapCityCodeToCode = (data) => {
  if (data?.content?.length) {
    data.content = data.content.map(({ cityCode, cityName, ...rest }) => ({
      ...rest,
      code: cityCode,
      city: cityName,
    }));
  }
  return data;
};
const mapSubCodeToCode = (data) => {
  if (data?.content?.length) {
    data.content = data.content.map(
      ({
        subCode,
        subGroupName,
        displayName,
        designation,
        department,
        mobile,
        ...rest
      }) => ({
        ...rest,
        code: subCode,
        name: subGroupName,
        DiplayName: displayName,
        des: designation,
        department: department,
        contact: mobile,
      })
    );
  }
  return data;
};

// ✅ Fetch linked users
export const getLinkedUserHelp = async (index, size) => {
  return await apiRequest('get', `/helper/user-linked`, { page: index, size });
};

// ✅ Fetch cities with mapping
export const getCities = async (index, size, sort) => {
  const data = await apiRequest('get', `/cities`, { page: index, size, sort });
  return mapCityCodeToCode(data);
};

export const getEmployees = async (index, size, sort) => {
  const data = await apiRequest('get', `/employee?manualCode=EM`, {
    page: index,
    size,
    sort,
  });
  return mapSubCodeToCode(data);
};

// ✅ Fetch user nature
export const getUserNature = async (index, size) => {
  return await apiRequest('get', `/helper/user-nature`, { page: index, size });
};

// ✅ Fetch header data by username
export const getHeaderData = async (userName) => {
  return await apiRequest('get', `/userMast/get-User`, { userName });
};

// ✅ Find user data
export const getFindData = async (index, size) => {
  return await apiRequest('get', `/userMast/find`, { page: index, size });
};

// ✅ Delete user by username
export const deleteData = async (userName) => {
  return await apiRequest('delete', `/userMast/delete`, { userName });
};

// ✅ Save new user data
export const saveData = async (payload) => {
  return await apiRequest('post', `/save`, {}, payload);
};
export const getRuleCode = async () => {
  return await apiRequest('get', `/filter`);
};
export const getPurpose = async () => {
  return await apiRequest('get', `/gate-purposes`);
};
export const getUnit = async () => {
  return await apiRequest('get', `/enviro`);
};
export const saveVehicleData = async (payload, authKey) => {
  return await apiRequest(
    'post',
    `/saveGateEntry`,
    { headers: { authKey } },
    payload
  );
};
