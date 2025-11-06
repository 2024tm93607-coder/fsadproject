// src/redux/reducers/authReducer.js

import { jwtDecode } from 'jwt-decode'; // <-- ADD THIS IMPORT
import {
  REGISTER_USER_SUCCESS,
  REGISTER_USER_FAILURE,
  LOGIN_USER_SUCCESS,
  LOGIN_USER_FAILURE,
  REGISTER_USER,
  LOGIN_USER,
  LOGOUT_USER,
} from '../constants/actionsTypes';

const initialState = {
  user: null, // This will hold the decoded token payload
  token: null,
  error: null,
  loading: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case REGISTER_USER:
    case LOGIN_USER:
      return { ...state, loading: true, error: null };

    case REGISTER_USER_SUCCESS:
      // Note: The original signup logic correctly stores the user object
      return { ...state, user: action.payload, loading: false };

    // --- THIS IS THE CRITICAL FIX ---
    case LOGIN_USER_SUCCESS:
      const userPayload = jwtDecode(action.payload.token); // Decode the token
      return {
        ...state,
        token: action.payload.token,
        user: userPayload, // Store the decoded user info (id, role, name)
        loading: false,
        error: null, // Clear error on success
      };
    // --- END FIX ---

    case REGISTER_USER_FAILURE:
      return { ...state, loading: false, error: action.payload }; // Added error payload
    case LOGIN_USER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        user: null, // Clear user/token on fail
        token: null,
      };

      case LOGOUT_USER:
      return initialState;

    default:
      return state;
  }
};

export default authReducer;