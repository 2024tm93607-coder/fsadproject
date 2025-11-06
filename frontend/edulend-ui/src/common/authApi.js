// src/common/api/authApi.js
import { httpRequest } from './connector/http';
import {
  transformRegisterRequest,
  transformRegisterResponse,
  transformLoginRequest,
  transformLoginResponse,
} from './transformers/authTransformer';

// --- THIS IS THE FIX ---
// Use the relative path. The http.js connector handles the base URL.
const AUTH_PATH = '/auth';

export const AuthAPI = {
  register: (payload) =>
    new Promise(async (resolve, reject) => {
      try {
        const client = httpRequest();
        const reqData = transformRegisterRequest(payload);
        // The path will now be correct: "/auth/register"
        const response = await client.post(`${AUTH_PATH}/register`, reqData, {
          withCredentials: true,
        });
        resolve(transformRegisterResponse(response.data));
      } catch (error) {
        console.error('Register API Error:', error);
        reject(error.response?.data || error.message);
      }
    }),

  login: (payload) =>
    new Promise(async (resolve, reject) => {
      try {
        const client = httpRequest();
        const reqData = transformLoginRequest(payload);
        // The path will now be correct: "/auth/login"
        const response = await client.post(`${AUTH_PATH}/login`, reqData, {
          withCredentials: true,
        });
        resolve(transformLoginResponse(response.data));
      } catch (error) {
        console.error('Login API Error:', error);
        reject(error.response?.data || error.message);
      }
    }),
};