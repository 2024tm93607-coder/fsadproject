// src/redux/reducers/equipmentReducer.js
import {
  FETCH_EQUIPMENT,
  FETCH_EQUIPMENT_SUCCESS,
  FETCH_EQUIPMENT_FAILURE,
  ADD_EQUIPMENT,
  ADD_EQUIPMENT_SUCCESS,
  ADD_EQUIPMENT_FAILURE,
} from '../constants/actionsTypes';

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const equipmentReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_EQUIPMENT:
    case ADD_EQUIPMENT:
      return { ...state, loading: true, error: null };

    case FETCH_EQUIPMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
      };

    case ADD_EQUIPMENT_SUCCESS:
      return {
        ...state,
        loading: false,
        items: [...state.items, action.payload], // Add new item to list
      };

    case FETCH_EQUIPMENT_FAILURE:
    case ADD_EQUIPMENT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default equipmentReducer;