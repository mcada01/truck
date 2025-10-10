import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, PaginateResult, Parking} from '../types';

interface ParkingState {
errorGetParkingsRequest: boolean;
requestingGetParkingsRequest: boolean;
successfulGetParkingsRequest: boolean;
dataGetParkingsRequest: any,
errorGetParkingRequest: boolean;
requestingGetParkingRequest: boolean;
successfulGetParkingRequest: boolean;
dataGetParkingRequest: any,
dataErrorGetParkingRequest: string | null;
dataErrorGetParkingsRequest: string | null;
errorCreateParkingRequest: boolean;
requestingCreateParkingRequest: boolean;
successfulCreateParkingRequest: boolean;
dataCreateParkingRequest: any,
dataErrorCreateParkingRequest: string | null;
errorUpdateParkingRequest: boolean;
requestingUpdateParkingRequest: boolean;
successfulUpdateParkingRequest: boolean;
dataUpdateParkingRequest: any,
dataErrorUpdateParkingRequest: string | null;
errorDeleteParkingRequest: boolean;
requestingDeleteParkingRequest: boolean;
successfulDeleteParkingRequest: boolean;
dataDeleteParkingRequest: any,
dataErrorDeleteParkingRequest: string | null;
}

const initialState: ParkingState = {
errorGetParkingsRequest: false,
requestingGetParkingsRequest: false,
successfulGetParkingsRequest: false,
dataGetParkingsRequest: null,
dataErrorGetParkingsRequest: null,
errorGetParkingRequest: false,
requestingGetParkingRequest: false,
successfulGetParkingRequest: false,
dataGetParkingRequest: null,
dataErrorGetParkingRequest: null,
errorCreateParkingRequest: false,
requestingCreateParkingRequest: false,
successfulCreateParkingRequest: false,
dataCreateParkingRequest: null,
dataErrorCreateParkingRequest: null,
errorUpdateParkingRequest: false,
requestingUpdateParkingRequest: false,
successfulUpdateParkingRequest: false,
dataUpdateParkingRequest: null,
dataErrorUpdateParkingRequest: null,
errorDeleteParkingRequest: false,
requestingDeleteParkingRequest: false,
successfulDeleteParkingRequest: false,
dataDeleteParkingRequest: null,
dataErrorDeleteParkingRequest: null
};

export const parkingSlice = createSlice({
name: 'parking',
initialState,
reducers: {
getParkingsRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetParkingsRequest = true;
      state.errorGetParkingsRequest = false;
      state.successfulGetParkingsRequest = false;
      state.dataGetParkingsRequest = null;
      state.dataErrorGetParkingsRequest = null;
    },
    getParkingsSuccess: (state, action: PayloadAction<PaginateResult<Parking>>) => {
      state.dataGetParkingsRequest = action.payload;
      state.requestingGetParkingsRequest = false;
      state.successfulGetParkingsRequest = true;
    },
    getParkingsFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetParkingsRequest = action.payload;
      state.errorGetParkingsRequest = true;
      state.successfulGetParkingsRequest = false;
    },
    getParkingsReset: (state) => {
      state.requestingGetParkingsRequest = false;
      state.errorGetParkingsRequest = false;
      state.successfulGetParkingsRequest = false;
      state.dataGetParkingsRequest = null;
      state.dataErrorGetParkingsRequest = null;
    },

    getParkingRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetParkingRequest = true;
      state.errorGetParkingRequest = false;
      state.successfulGetParkingRequest = false;
      state.dataGetParkingRequest = null;
      state.dataErrorGetParkingRequest = null;
    },
    getParkingSuccess: (state, action: PayloadAction<Parking>) => {
      state.dataGetParkingRequest = action.payload;
      state.requestingGetParkingRequest = false;
      state.successfulGetParkingRequest = true;
    },
    getParkingFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetParkingRequest = action.payload;
      state.errorGetParkingRequest = true;
      state.successfulGetParkingRequest = false;
    },
    getParkingReset: (state) => {
      state.requestingGetParkingRequest = false;
      state.errorGetParkingRequest = false;
      state.successfulGetParkingRequest = false;
      state.dataGetParkingRequest = null;
      state.dataErrorGetParkingRequest = null;
    },

    createParkingRequest: (state, action: PayloadAction<Parking>) => {
      state.requestingCreateParkingRequest = true;
      state.errorCreateParkingRequest = false;
      state.successfulCreateParkingRequest = false;
      state.dataCreateParkingRequest = null;
      state.dataErrorCreateParkingRequest = null;
    },
    createParkingSuccess: (state, action: PayloadAction<Parking>) => {
      state.dataCreateParkingRequest = action.payload;
      state.requestingCreateParkingRequest = false;
      state.successfulCreateParkingRequest = true;
    },
    createParkingFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorCreateParkingRequest = action.payload;
      state.errorCreateParkingRequest = true;
      state.successfulCreateParkingRequest = false;
    },
    createParkingReset: (state) => {
      state.requestingCreateParkingRequest = false;
      state.errorCreateParkingRequest = false;
      state.successfulCreateParkingRequest = false;
      state.dataCreateParkingRequest = null;
      state.dataErrorCreateParkingRequest = null;
    },
    updateParkingRequest: (state, action: PayloadAction<{ idParking: string, parkingData: any }>) => {
      state.requestingUpdateParkingRequest = true;
      state.errorUpdateParkingRequest = false;
      state.successfulUpdateParkingRequest = false;
      state.dataUpdateParkingRequest = null;
      state.dataErrorUpdateParkingRequest = null;
    },
    updateParkingSuccess: (state, action: PayloadAction<Parking>) => {
      state.dataUpdateParkingRequest = action.payload;
      state.requestingUpdateParkingRequest = false;
      state.successfulUpdateParkingRequest = true;
    },
    updateParkingFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorUpdateParkingRequest = action.payload;
      state.errorUpdateParkingRequest = true;
      state.successfulUpdateParkingRequest = false;
    },
    updateParkingReset: (state) => {
      state.requestingUpdateParkingRequest = false;
      state.errorUpdateParkingRequest = false;
      state.successfulUpdateParkingRequest = false;
      state.dataUpdateParkingRequest = null;
      state.dataErrorUpdateParkingRequest = null;
    },
    deleteParkingRequest: (state, action: PayloadAction<any>) => {
      state.requestingDeleteParkingRequest = true;
      state.errorDeleteParkingRequest = false;
      state.successfulDeleteParkingRequest = false;
      state.dataDeleteParkingRequest = null;
      state.dataErrorDeleteParkingRequest = null;
    },
    deleteParkingSuccess: (state, action: PayloadAction<Parking>) => {
      state.dataDeleteParkingRequest = action.payload;
      state.requestingDeleteParkingRequest = false;
      state.successfulDeleteParkingRequest = true;
    },
    deleteParkingFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorDeleteParkingRequest = action.payload;
      state.errorDeleteParkingRequest = true;
      state.successfulDeleteParkingRequest = false;
    },
    deleteParkingReset: (state) => {
      state.requestingDeleteParkingRequest = false;
      state.errorDeleteParkingRequest = false;
      state.successfulDeleteParkingRequest = false;
      state.dataDeleteParkingRequest = null;
      state.dataErrorDeleteParkingRequest = null;
    }
  }
});

export const {
  getParkingsRequest,
  getParkingsSuccess,
  getParkingsFailure,
  getParkingsReset,
  getParkingRequest,
  getParkingSuccess,
  getParkingFailure,
  getParkingReset,
  createParkingRequest,
  createParkingSuccess,
  createParkingFailure,
  createParkingReset,
  updateParkingRequest,
  updateParkingSuccess,
  updateParkingFailure,
  updateParkingReset,
  deleteParkingRequest,
  deleteParkingSuccess,
  deleteParkingFailure,
  deleteParkingReset
} = parkingSlice.actions;
export default parkingSlice.reducer;
