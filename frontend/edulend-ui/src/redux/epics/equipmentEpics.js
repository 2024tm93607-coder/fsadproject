// src/redux/epics/equipmentEpics.js
import { ofType, combineEpics } from 'redux-observable';
import { from, of } from 'rxjs';
import { mergeMap, map, catchError, withLatestFrom } from 'rxjs/operators';
import {
  FETCH_EQUIPMENT,
  ADD_EQUIPMENT,
} from '../constants/actionsTypes';
import {
  fetchEquipmentSuccess,
  fetchEquipmentFailure,
  addEquipmentSuccess,
  addEquipmentFailure,
} from '../actions/equipmentActions';
import { EquipmentAPI } from '../../common/equipmentApi';

// Epic to fetch equipment list
const fetchEquipmentEpic = (action$, state$) =>
  action$.pipe(
    ofType(FETCH_EQUIPMENT),
    withLatestFrom(state$), // Get current state
    mergeMap(([, state]) => {
      const token = state.auth.token; // Get token from auth state
      if (!token) {
        return of(fetchEquipmentFailure('No token found'));
      }
      return from(EquipmentAPI.list(token)).pipe(
        map((response) => fetchEquipmentSuccess(response)),
        catchError((error) => of(fetchEquipmentFailure(error)))
      );
    })
  );

// Epic to add new equipment
const addEquipmentEpic = (action$, state$) =>
  action$.pipe(
    ofType(ADD_EQUIPMENT),
    withLatestFrom(state$), // Get current state
    mergeMap(([action, state]) => {
      const token = state.auth.token; // Get token
      if (!token) {
        return of(addEquipmentFailure('No token found'));
      }
      // Pass payload and token to API
      return from(EquipmentAPI.create(action.payload, token)).pipe(
        map((response) => addEquipmentSuccess(response)),
        catchError((error) => of(addEquipmentFailure(error)))
      );
    })
  );

export const equipmentEpics = combineEpics(
  fetchEquipmentEpic,
  addEquipmentEpic
);