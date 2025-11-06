// src/common/equipmentApi.js
import { httpRequest } from './connector/http';

// The httpRequest connector already has the baseURL ("https://localhost:5001")
const API_PATH = '/api/equipments'; // Proxy path to backend equipment API

export const EquipmentAPI = {
  /**
   * Fetches all equipment.
   * @param {string} token - The JWT token for authorization.
   */
  list: (token) =>
    new Promise(async (resolve, reject) => {
      try {
        const client = httpRequest();
        const response = await client.get(API_PATH, {
          // Send token for auth (even though GET is public, it's good practice)
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        // The backend controller returns { success: true, ..., data: items }
        resolve(response.data.data);
      } catch (error) {
        console.error('List Equipment API Error:', error);
        reject(error.response?.data || error.message);
      }
    }),

  /**
   * Creates a new equipment item.
   * @param {Object} payload - New equipment data (name, category, condition, quantity).
   * @param {string} token - The JWT token (must be admin).
   */
  create: (payload, token) =>
    new Promise(async (resolve, reject) => {
      try {
        const client = httpRequest();
        // Backend model fields: name, category, condition, quantity, available
        const reqData = {
          name: payload.name,
          category: payload.category,
          condition: payload.condition,
          quantity: parseInt(payload.quantity, 10),
          available: parseInt(payload.quantity, 10), // On creation, available = total quantity
        };

        const response = await client.post(API_PATH, reqData, {
          headers: {
            Authorization: `Bearer ${token}`, // Admin role checked by backend
          },
        });
        // Return the new equipment item
        resolve(response.data.data);
      } catch (error) {
        console.error('Create Equipment API Error:', error);
        reject(error.response?.data || error.message);
      }
    }),
};