import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, PaginateResult, Amenity} from '../types';

interface AmenityState {
    errorGetAmenitiesRequest: boolean;
    requestingGetAmenitiesRequest: boolean;
    successfulGetAmenitiesRequest: boolean;
    dataGetAmenitiesRequest: any,
    dataErrorUpdateAmenitiesRequest: string | null;
}

const initialState: AmenityState = {
    errorGetAmenitiesRequest: false,
    requestingGetAmenitiesRequest: false,
    successfulGetAmenitiesRequest: false,
    dataGetAmenitiesRequest: null,
    dataErrorUpdateAmenitiesRequest: null
};

export const amenitySlice = createSlice({
name: 'amenity',
initialState,
reducers: {
    getAmenitiesRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetAmenitiesRequest = true;
      state.errorGetAmenitiesRequest = false;
      state.successfulGetAmenitiesRequest = false;
      state.dataGetAmenitiesRequest = null;
      state.dataErrorUpdateAmenitiesRequest = null;
    },
    getAmenitiesSuccess: (state, action: PayloadAction<PaginateResult<Amenity>>) => {
        console.log('data', action.payload)
      state.dataGetAmenitiesRequest = action.payload;
      state.requestingGetAmenitiesRequest = false;
      state.successfulGetAmenitiesRequest = true;
    },
    getAmenitiesFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorUpdateAmenitiesRequest = action.payload;
      state.errorGetAmenitiesRequest = true;
      state.successfulGetAmenitiesRequest = false;
    },
    getAmenitiesReset: (state) => {
      state.requestingGetAmenitiesRequest = false;
      state.errorGetAmenitiesRequest = false;
      state.successfulGetAmenitiesRequest = false;
      state.dataGetAmenitiesRequest = null;
      state.dataErrorUpdateAmenitiesRequest = null;
    },
 }
});

export const {
  getAmenitiesRequest,
  getAmenitiesSuccess,
  getAmenitiesFailure,
  getAmenitiesReset,
} = amenitySlice.actions;
export default amenitySlice.reducer;
