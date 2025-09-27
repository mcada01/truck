import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface DashboardState {
  errorGetDashboardRequest: boolean;
  requestingGetDashboardRequest: boolean;
  successfulGetDashboardRequest: boolean;
  dataGetDashboardRequest: any;
  dataErrorGetDashboardRequest:  any;
  errorGetDashboardByCommuneRequest: boolean;
  requestingGetDashboardByCommuneRequest: boolean;
  successfulGetDashboardByCommuneRequest: boolean;
  dataGetDashboardByCommuneRequest: any;
  dataErrorGetDashboardByCommuneRequest:  any;
}

const initialState: DashboardState = {
  errorGetDashboardRequest: false,
  requestingGetDashboardRequest: false,
  successfulGetDashboardRequest: false,
  dataGetDashboardRequest: null,
  dataErrorGetDashboardRequest: null,
  errorGetDashboardByCommuneRequest: false,
  requestingGetDashboardByCommuneRequest: false,
  successfulGetDashboardByCommuneRequest: false,
  dataGetDashboardByCommuneRequest: null,
  dataErrorGetDashboardByCommuneRequest: null,
};

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    getDashboardRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetDashboardRequest = true;
      state.errorGetDashboardRequest = false;
      state.successfulGetDashboardRequest = false;
      state.dataGetDashboardRequest = null;
      state.dataErrorGetDashboardRequest = null;
    },
    getDashboardSuccess: (state, action: PayloadAction<any>) => {
      state.dataGetDashboardRequest = action.payload;
      state.requestingGetDashboardRequest = false;
      state.successfulGetDashboardRequest = true;
    },
    getDashboardFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetDashboardRequest = action.payload;
      state.errorGetDashboardRequest = true;
      state.successfulGetDashboardRequest = false;
    },
    getDashboardReset: (state) => {
      state.requestingGetDashboardRequest = false;
      state.errorGetDashboardRequest = false;
      state.successfulGetDashboardRequest = false;
      state.dataGetDashboardRequest = null;
      state.dataErrorGetDashboardRequest = null;
    },
    getDashboardByCommuneRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetDashboardByCommuneRequest = true;
      state.errorGetDashboardByCommuneRequest = false;
      state.successfulGetDashboardByCommuneRequest = false;
      state.dataGetDashboardByCommuneRequest = null;
      state.dataErrorGetDashboardByCommuneRequest = null;
    },
    getDashboardByCommuneSuccess: (state, action: PayloadAction<any>) => {
      state.dataGetDashboardByCommuneRequest = action.payload;
      state.requestingGetDashboardByCommuneRequest = false;
      state.successfulGetDashboardByCommuneRequest = true;
    },
    getDashboardByCommuneFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetDashboardByCommuneRequest = action.payload;
      state.errorGetDashboardByCommuneRequest = true;
      state.successfulGetDashboardByCommuneRequest = false;
    },
    getDashboardByCommuneReset: (state) => {
      state.requestingGetDashboardByCommuneRequest = false;
      state.errorGetDashboardByCommuneRequest = false;
      state.successfulGetDashboardByCommuneRequest = false;
      state.dataGetDashboardByCommuneRequest = null;
      state.dataErrorGetDashboardByCommuneRequest = null;
    }
  }
});

export const {
  getDashboardRequest,
  getDashboardSuccess,
  getDashboardFailure,
  getDashboardReset,
  getDashboardByCommuneRequest,
  getDashboardByCommuneSuccess,
  getDashboardByCommuneFailure,
  getDashboardByCommuneReset

} = dashboardSlice.actions;
export default dashboardSlice.reducer;
