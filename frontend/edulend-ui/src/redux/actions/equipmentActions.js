// src/redux/actions/equipmentActions.js
import {
  FETCH_EQUIPMENT,
  FETCH_EQUIPMENT_SUCCESS,
  FETCH_EQUIPMENT_FAILURE,
  ADD_EQUIPMENT,
  ADD_EQUIPMENT_SUCCESS,
  ADD_EQUIPMENT_FAILURE,
} from '../constants/actionsTypes';

// Fetch List
export const fetchEquipment = () => ({
  type: FETCH_EQUIPMENT,
});

export const fetchEquipmentSuccess = (equipment) => ({
  type: FETCH_EQUIPMENT_SUCCESS,
  payload: equipment,
});

export const fetchEquipmentFailure = (error) => ({
  type: FETCH_EQUIPMENT_FAILURE,
  payload: error,
});

// Add New
export const addEquipment = (payload) => ({
  type: ADD_EQUIPMENT,
  payload,
});

export const addEquipmentSuccess = (equipment) => ({
  type: ADD_EQUIPMENT_SUCCESS,
  payload: equipment,
});

export const addEquipmentFailure = (error) => ({
  type: ADD_EQUIPMENT_FAILURE,
  payload: error,
});