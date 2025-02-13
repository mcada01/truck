import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface Alert {
  type: 'success' | 'danger' | 'info' | 'warning';
  message: string;
  title: string;
  timeout: number;
  id: number;
}

interface AlertState {
  alerts: Alert[];
}

const initialState: AlertState = {
  alerts: []
};

export const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    addAlert: (state, action: PayloadAction<Alert>) => {
      state.alerts.push(action.payload);
    },
    removeAlert: (state, action: PayloadAction<number>) => {
      state.alerts = state.alerts.filter(alert => alert.id !== action.payload);
    }
  }
});

export const {addAlert, removeAlert} = alertSlice.actions;

export default alertSlice.reducer;
