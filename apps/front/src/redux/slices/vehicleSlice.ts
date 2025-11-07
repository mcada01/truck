import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, PaginateResult, Vehicle} from '../types';

interface VehicleState {
errorGetVehiclesRequest: boolean;
requestingGetVehiclesRequest: boolean;
successfulGetVehiclesRequest: boolean;
dataGetVehiclesRequest: any,
errorGetVehicleRequest: boolean;
requestingGetVehicleRequest: boolean;
successfulGetVehicleRequest: boolean;
dataGetVehicleRequest: any,
dataErrorGetVehicleRequest: string | null;
dataErrorGetVehiclesRequest: string | null;
errorCreateVehicleRequest: boolean;
requestingCreateVehicleRequest: boolean;
successfulCreateVehicleRequest: boolean;
dataCreateVehicleRequest: any,
dataErrorCreateVehicleRequest: string | null;
errorUpdateVehicleRequest: boolean;
requestingUpdateVehicleRequest: boolean;
successfulUpdateVehicleRequest: boolean;
dataUpdateVehicleRequest: any,
dataErrorUpdateVehicleRequest: string | null;
errorDeleteVehicleRequest: boolean;
requestingDeleteVehicleRequest: boolean;
successfulDeleteVehicleRequest: boolean;
dataDeleteVehicleRequest: any,
dataErrorDeleteVehicleRequest: string | null;
errorSaveVehicleRequest: boolean;
requestingSaveVehicleRequest: boolean;
successfulSaveVehicleRequest: boolean;
dataSaveVehicleRequest: any,
dataErrorSaveVehicleRequest: string | null;
}

const initialState: VehicleState = {
errorGetVehiclesRequest: false,
requestingGetVehiclesRequest: false,
successfulGetVehiclesRequest: false,
dataGetVehiclesRequest: null,
dataErrorGetVehiclesRequest: null,
errorGetVehicleRequest: false,
requestingGetVehicleRequest: false,
successfulGetVehicleRequest: false,
dataGetVehicleRequest: null,
dataErrorGetVehicleRequest: null,
errorCreateVehicleRequest: false,
requestingCreateVehicleRequest: false,
successfulCreateVehicleRequest: false,
dataCreateVehicleRequest: null,
dataErrorCreateVehicleRequest: null,
errorUpdateVehicleRequest: false,
requestingUpdateVehicleRequest: false,
successfulUpdateVehicleRequest: false,
dataUpdateVehicleRequest: null,
dataErrorUpdateVehicleRequest: null,
errorDeleteVehicleRequest: false,
requestingDeleteVehicleRequest: false,
successfulDeleteVehicleRequest: false,
dataDeleteVehicleRequest: null,
dataErrorDeleteVehicleRequest: null,
errorSaveVehicleRequest: false,
requestingSaveVehicleRequest: false,
successfulSaveVehicleRequest: false,
dataSaveVehicleRequest: null,
dataErrorSaveVehicleRequest: null,
};

export const vehicleSlice = createSlice({
name: 'vehicle',
initialState,
reducers: {
    getVehiclesRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetVehiclesRequest = true;
      state.errorGetVehiclesRequest = false;
      state.successfulGetVehiclesRequest = false;
      state.dataGetVehiclesRequest = null;
      state.dataErrorGetVehiclesRequest = null;
    },
    getVehiclesSuccess: (state, action: PayloadAction<PaginateResult<Vehicle>>) => {
      state.dataGetVehiclesRequest = action.payload;
      state.requestingGetVehiclesRequest = false;
      state.successfulGetVehiclesRequest = true;
    },
    getVehiclesFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetVehiclesRequest = action.payload;
      state.errorGetVehiclesRequest = true;
      state.successfulGetVehiclesRequest = false;
    },
    getVehiclesReset: (state) => {
      state.requestingGetVehiclesRequest = false;
      state.errorGetVehiclesRequest = false;
      state.successfulGetVehiclesRequest = false;
      state.dataGetVehiclesRequest = null;
      state.dataErrorGetVehiclesRequest = null;
    },

    getVehicleRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetVehicleRequest = true;
      state.errorGetVehicleRequest = false;
      state.successfulGetVehicleRequest = false;
      state.dataGetVehicleRequest = null;
      state.dataErrorGetVehicleRequest = null;
    },
    getVehicleSuccess: (state, action: PayloadAction<Vehicle>) => {
      state.dataGetVehicleRequest = action.payload;
      state.requestingGetVehicleRequest = false;
      state.successfulGetVehicleRequest = true;
    },
    getVehicleFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetVehicleRequest = action.payload;
      state.errorGetVehicleRequest = true;
      state.successfulGetVehicleRequest = false;
    },
    getVehicleReset: (state) => {
      state.requestingGetVehicleRequest = false;
      state.errorGetVehicleRequest = false;
      state.successfulGetVehicleRequest = false;
      state.dataGetVehicleRequest = null;
      state.dataErrorGetVehicleRequest = null;
    },
    createVehicleRequest: (state, action: PayloadAction<Vehicle>) => {
      state.requestingCreateVehicleRequest = true;
      state.errorCreateVehicleRequest = false;
      state.successfulCreateVehicleRequest = false;
      state.dataCreateVehicleRequest = null;
      state.dataErrorCreateVehicleRequest = null;
    },
    createVehicleSuccess: (state, action: PayloadAction<Vehicle>) => {
      state.dataCreateVehicleRequest = action.payload;
      state.requestingCreateVehicleRequest = false;
      state.successfulCreateVehicleRequest = true;
    },
    createVehicleFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorCreateVehicleRequest = action.payload;
      state.errorCreateVehicleRequest = true;
      state.successfulCreateVehicleRequest = false;
    },
    createVehicleReset: (state) => {
      state.requestingCreateVehicleRequest = false;
      state.errorCreateVehicleRequest = false;
      state.successfulCreateVehicleRequest = false;
      state.dataCreateVehicleRequest = null;
      state.dataErrorCreateVehicleRequest = null;
    },
    updateVehicleRequest: (state, action: PayloadAction<{ idVehicle: string, roleData: any }>) => {
      state.requestingUpdateVehicleRequest = true;
      state.errorUpdateVehicleRequest = false;
      state.successfulUpdateVehicleRequest = false;
      state.dataUpdateVehicleRequest = null;
      state.dataErrorUpdateVehicleRequest = null;
    },
    updateVehicleSuccess: (state, action: PayloadAction<Vehicle>) => {
      state.dataUpdateVehicleRequest = action.payload;
      state.requestingUpdateVehicleRequest = false;
      state.successfulUpdateVehicleRequest = true;
    },
    updateVehicleFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorUpdateVehicleRequest = action.payload;
      state.errorUpdateVehicleRequest = true;
      state.successfulUpdateVehicleRequest = false;
    },
    updateVehicleReset: (state) => {
      state.requestingUpdateVehicleRequest = false;
      state.errorUpdateVehicleRequest = false;
      state.successfulUpdateVehicleRequest = false;
      state.dataUpdateVehicleRequest = null;
      state.dataErrorUpdateVehicleRequest = null;
    },
    deleteVehicleRequest: (state, action: PayloadAction<any>) => {
      state.requestingDeleteVehicleRequest = true;
      state.errorDeleteVehicleRequest = false;
      state.successfulDeleteVehicleRequest = false;
      state.dataDeleteVehicleRequest = null;
      state.dataErrorDeleteVehicleRequest = null;
    },
    deleteVehicleSuccess: (state, action: PayloadAction<Vehicle>) => {
      state.dataDeleteVehicleRequest = action.payload;
      state.requestingDeleteVehicleRequest = false;
      state.successfulDeleteVehicleRequest = true;
    },
    deleteVehicleFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorDeleteVehicleRequest = action.payload;
      state.errorDeleteVehicleRequest = true;
      state.successfulDeleteVehicleRequest = false;
    },
    deleteVehicleReset: (state) => {
      state.requestingDeleteVehicleRequest = false;
      state.errorDeleteVehicleRequest = false;
      state.successfulDeleteVehicleRequest = false;
      state.dataDeleteVehicleRequest = null;
      state.dataErrorDeleteVehicleRequest = null;
    },
    saveVehicleRequest: (state, action: PayloadAction<{vehicleData: any, idVehicle: string }>) => {
      state.requestingSaveVehicleRequest = true;
      state.errorSaveVehicleRequest = false;
      state.successfulSaveVehicleRequest = false;
      state.dataSaveVehicleRequest = null;
      state.dataErrorSaveVehicleRequest = null;
    },
    saveVehicleSuccess: (state, action: PayloadAction<Vehicle>) => {
      state.requestingSaveVehicleRequest = action.payload;
      state.requestingCreateVehicleRequest = false;
      state.successfulSaveVehicleRequest = true;
    },
    saveVehicleFailure: (state, action: PayloadAction<string>) => {
      state.requestingSaveVehicleRequest = action.payload;
      state.errorSaveVehicleRequest = true;
      state.successfulSaveVehicleRequest = false;
    },
    saveVehicleReset: (state) => {
      state.requestingSaveVehicleRequest = false;
      state.errorSaveVehicleRequest = false;
      state.successfulSaveVehicleRequest = false;
      state.dataSaveVehicleRequest = null;
      state.dataErrorSaveVehicleRequest = null;
    },
  }
});

export const {
  getVehiclesRequest,
  getVehiclesSuccess,
  getVehiclesFailure,
  getVehiclesReset,
  getVehicleRequest,
  getVehicleSuccess,
  getVehicleFailure,
  getVehicleReset,
  createVehicleRequest,
  createVehicleSuccess,
  createVehicleFailure,
  createVehicleReset,
  updateVehicleRequest,
  updateVehicleSuccess,
  updateVehicleFailure,
  updateVehicleReset,
  deleteVehicleRequest,
  deleteVehicleSuccess,
  deleteVehicleFailure,
  deleteVehicleReset,
  saveVehicleRequest,
  saveVehicleSuccess,
  saveVehicleFailure,
  saveVehicleReset,
} = vehicleSlice.actions;
export default vehicleSlice.reducer;
