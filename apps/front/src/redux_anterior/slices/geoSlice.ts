import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  PaginateOptions,
  Country,
  City,
  Commune,
  Neighborhood,
  Department,
  PaginateResult,
  District,
} from "../types";

interface GeoState {
  errorGetCountriesRequest: boolean;
  requestingGetCountriesRequest: boolean;
  successfulGetCountriesRequest: boolean;
  dataGetCountriesRequest: any;
  dataErrorGetCountriesRequest: string | null;
  errorGetCitiesRequest: boolean;
  requestingGetCitiesRequest: boolean;
  successfulGetCitiesRequest: boolean;
  dataGetCitiesRequest: any;
  dataErrorGetCitiesRequest: string | null;
  errorGetCommunesRequest: boolean;
  requestingGetCommunesRequest: boolean;
  successfulGetCommunesRequest: boolean;
  dataGetCommunesRequest: any;
  dataErrorGetCommunesRequest: string | null;
  errorGetNeighborhoodsRequest: boolean;
  requestingGetNeighborhoodsRequest: boolean;
  successfulGetNeighborhoodsRequest: boolean;
  dataGetNeighborhoodsRequest: any;
  dataErrorGetNeighborhoodsRequest: string | null;
  errorGetDepartmentsByCountryRequest: boolean;
  requestingGetDepartmentsByCountryRequest: boolean;
  successfulGetDepartmentsByCountryRequest: boolean;
  dataGetDepartmentsByCountryRequest: any;
  dataErrorGetDepartmentsByCountryRequest: string | null;
  errorGetCitiesByDepartmentRequest: boolean;
  requestingGetCitiesByDepartmentRequest: boolean;
  successfulGetCitiesByDepartmentRequest: boolean;
  dataGetCitiesByDepartmentRequest: any;
  dataErrorGetCitiesByDepartmentRequest: string | null;
  errorGetCommunesByCityRequest: boolean;
  requestingGetCommunesByCityRequest: boolean;
  successfulGetCommunesByCityRequest: boolean;
  dataGetCommunesByCityRequest: any;
  dataErrorGetCommunesByCityRequest: string | null;
  errorGetNeighborhoodsByCommuneRequest: boolean;
  requestingGetNeighborhoodsByCommuneRequest: boolean;
  successfulGetNeighborhoodsByCommuneRequest: boolean;
  dataGetNeighborhoodsByCommuneRequest: any;
  dataErrorGetNeighborhoodsByCommuneRequest: string | null;
  errorGetDistrictsByDepartmentRequest: boolean;
  requestingGetDistrictsByDepartmentRequest: boolean;
  successfulGetDistrictsByDepartmentRequest: boolean;
  dataGetDistrictsByDepartmentRequest: any;
  dataErrorGetDistrictsByDepartmentRequest: string | null;
}

const initialState: GeoState = {
  errorGetCountriesRequest: false,
  requestingGetCountriesRequest: false,
  successfulGetCountriesRequest: false,
  dataGetCountriesRequest: null,
  dataErrorGetCountriesRequest: null,
  errorGetCitiesRequest: false,
  requestingGetCitiesRequest: false,
  successfulGetCitiesRequest: false,
  dataGetCitiesRequest: null,
  dataErrorGetCitiesRequest: null,
  errorGetCommunesRequest: false,
  requestingGetCommunesRequest: false,
  successfulGetCommunesRequest: false,
  dataGetCommunesRequest: null,
  dataErrorGetCommunesRequest: null,
  errorGetNeighborhoodsRequest: false,
  requestingGetNeighborhoodsRequest: false,
  successfulGetNeighborhoodsRequest: false,
  dataGetNeighborhoodsRequest: null,
  dataErrorGetNeighborhoodsRequest: null,
  errorGetDepartmentsByCountryRequest: false,
  requestingGetDepartmentsByCountryRequest: false,
  successfulGetDepartmentsByCountryRequest: false,
  dataGetDepartmentsByCountryRequest: null,
  dataErrorGetDepartmentsByCountryRequest: null,
  errorGetCitiesByDepartmentRequest: false,
  requestingGetCitiesByDepartmentRequest: false,
  successfulGetCitiesByDepartmentRequest: false,
  dataGetCitiesByDepartmentRequest: null,
  dataErrorGetCitiesByDepartmentRequest: null,
  errorGetCommunesByCityRequest: false,
  requestingGetCommunesByCityRequest: false,
  successfulGetCommunesByCityRequest: false,
  dataGetCommunesByCityRequest: null,
  dataErrorGetCommunesByCityRequest: null,
  errorGetNeighborhoodsByCommuneRequest: false,
  requestingGetNeighborhoodsByCommuneRequest: false,
  successfulGetNeighborhoodsByCommuneRequest: false,
  dataGetNeighborhoodsByCommuneRequest: null,
  dataErrorGetNeighborhoodsByCommuneRequest: null,
  errorGetDistrictsByDepartmentRequest: false,
  requestingGetDistrictsByDepartmentRequest: false,
  successfulGetDistrictsByDepartmentRequest: false,
  dataGetDistrictsByDepartmentRequest: null,
  dataErrorGetDistrictsByDepartmentRequest: null,
};

export const geoSlice = createSlice({
  name: "geo",
  initialState,
  reducers: {
    getCountriesRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetCountriesRequest = true;
      state.errorGetCountriesRequest = false;
      state.successfulGetCountriesRequest = false;
      state.dataGetCountriesRequest = null;
      state.dataErrorGetCountriesRequest = null;
    },
    getCountriesSuccess: (state, action: PayloadAction<PaginateResult<Country>>) => {
      state.dataGetCountriesRequest = action.payload;
      state.requestingGetCountriesRequest = false;
      state.successfulGetCountriesRequest = true;
    },
    getCountriesFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetCountriesRequest = action.payload;
      state.errorGetCountriesRequest = true;
      state.successfulGetCountriesRequest = false;
    },
    getCitiesRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetCitiesRequest = true;
      state.errorGetCitiesRequest = false;
      state.successfulGetCitiesRequest = false;
      state.dataGetCitiesRequest = null;
      state.dataErrorGetCitiesRequest = null;
    },
    getCitiesSuccess: (state, action: PayloadAction<PaginateResult<City>>) => {
      state.dataGetCitiesRequest = action.payload;
      state.requestingGetCitiesRequest = false;
      state.successfulGetCitiesRequest = true;
    },
    getCitiesFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetCitiesRequest = action.payload;
      state.errorGetCitiesRequest = true;
      state.successfulGetCitiesRequest = false;
    },
    getCommunesRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetCommunesRequest = true;
      state.errorGetCommunesRequest = false;
      state.successfulGetCommunesRequest = false;
      state.dataGetCommunesRequest = null;
      state.dataErrorGetCommunesRequest = null;
    },
    getCommunesSuccess: (state, action: PayloadAction<PaginateResult<Commune>>) => {
      state.dataGetCommunesRequest = action.payload;
      state.requestingGetCommunesRequest = false;
      state.successfulGetCommunesRequest = true;
    },
    getCommunesFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetCommunesRequest = action.payload;
      state.errorGetCommunesRequest = true;
      state.successfulGetCommunesRequest = false;
    },
    getNeighborhoodsRequest: (
      state,
      action: PayloadAction<PaginateOptions>
    ) => {
      state.requestingGetNeighborhoodsRequest = true;
      state.errorGetNeighborhoodsRequest = false;
      state.successfulGetNeighborhoodsRequest = false;
      state.dataGetNeighborhoodsRequest = null;
      state.dataErrorGetNeighborhoodsRequest = null;
    },
    getNeighborhoodsSuccess: (state, action: PayloadAction<PaginateResult<Neighborhood>>) => {
      state.dataGetNeighborhoodsRequest = action.payload;
      state.requestingGetNeighborhoodsRequest = false;
      state.successfulGetNeighborhoodsRequest = true;
    },
    getNeighborhoodsFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetNeighborhoodsRequest = action.payload;
      state.errorGetNeighborhoodsRequest = true;
      state.successfulGetNeighborhoodsRequest = false;
    },
    getDepartmentsByCountryRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetDepartmentsByCountryRequest = true;
      state.errorGetDepartmentsByCountryRequest = false;
      state.successfulGetDepartmentsByCountryRequest = false;
      state.dataGetDepartmentsByCountryRequest = null;
      state.dataErrorGetDepartmentsByCountryRequest = null;
    },
    getDepartmentsByCountrySuccess: (
      state,
      action: PayloadAction<Department[]>
    ) => {
      state.dataGetDepartmentsByCountryRequest = action.payload;
      state.requestingGetDepartmentsByCountryRequest = false;
      state.successfulGetDepartmentsByCountryRequest = true;
    },
    getDepartmentsByCountryFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetDepartmentsByCountryRequest = action.payload;
      state.errorGetDepartmentsByCountryRequest = true;
      state.successfulGetDepartmentsByCountryRequest = false;
    },
    getCitiesByDepartmentRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetCitiesByDepartmentRequest = true;
      state.errorGetCitiesByDepartmentRequest = false;
      state.successfulGetCitiesByDepartmentRequest = false;
      state.dataGetCitiesByDepartmentRequest = null;
      state.dataErrorGetCitiesByDepartmentRequest = null;
    },
    getCitiesByDepartmentSuccess: (state, action: PayloadAction<City[]>) => {
      state.dataGetCitiesByDepartmentRequest = action.payload;
      state.requestingGetCitiesByDepartmentRequest = false;
      state.successfulGetCitiesByDepartmentRequest = true;
    },
    getCitiesByDepartmentFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetCitiesByDepartmentRequest = action.payload;
      state.errorGetCitiesByDepartmentRequest = true;
      state.successfulGetCitiesByDepartmentRequest = false;
    },
    getCommunesByCityRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetCommunesByCityRequest = true;
      state.errorGetCommunesByCityRequest = false;
      state.successfulGetCommunesByCityRequest = false;
      state.dataGetCommunesByCityRequest = null;
      state.dataErrorGetCommunesByCityRequest = null;
    },
    getCommunesByCitySuccess: (state, action: PayloadAction<Commune[]>) => {
      state.dataGetCommunesByCityRequest = action.payload;
      state.requestingGetCommunesByCityRequest = false;
      state.successfulGetCommunesByCityRequest = true;
    },
    getCommunesByCityFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetCommunesByCityRequest = action.payload;
      state.errorGetCommunesByCityRequest = true;
      state.successfulGetCommunesByCityRequest = false;
    },
    getNeighborhoodsByCommuneRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetNeighborhoodsByCommuneRequest = true;
      state.errorGetNeighborhoodsByCommuneRequest = false;
      state.successfulGetNeighborhoodsByCommuneRequest = false;
      state.dataGetNeighborhoodsByCommuneRequest = null;
      state.dataErrorGetNeighborhoodsByCommuneRequest = null;
    },
    getNeighborhoodsByCommuneSuccess: (
      state,
      action: PayloadAction<Neighborhood[]>
    ) => {
      state.dataGetNeighborhoodsByCommuneRequest = action.payload;
      state.requestingGetNeighborhoodsByCommuneRequest = false;
      state.successfulGetNeighborhoodsByCommuneRequest = true;
    },
    getNeighborhoodsByCommuneFailure: (
      state,
      action: PayloadAction<string>
    ) => {
      state.dataErrorGetNeighborhoodsByCommuneRequest = action.payload;
      state.errorGetNeighborhoodsByCommuneRequest = true;
      state.successfulGetNeighborhoodsByCommuneRequest = false;
    },
    getDistrictsByDepartmentRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetDistrictsByDepartmentRequest = true;
      state.errorGetDistrictsByDepartmentRequest = false;
      state.successfulGetDistrictsByDepartmentRequest = false;
      state.dataGetDistrictsByDepartmentRequest = null;
      state.dataErrorGetDistrictsByDepartmentRequest = null;
    },
    getDistrictsByDepartmentSuccess: (state, action: PayloadAction<District[]>) => {
      state.dataGetDistrictsByDepartmentRequest = action.payload;
      state.requestingGetDistrictsByDepartmentRequest = false;
      state.successfulGetDistrictsByDepartmentRequest = true;
    },
    getDistrictsByDepartmentFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetDistrictsByDepartmentRequest = action.payload;
      state.errorGetDistrictsByDepartmentRequest = true;
      state.successfulGetDistrictsByDepartmentRequest = false;
    },
  },
});

export const {
  getCountriesRequest,
  getCountriesSuccess,
  getCountriesFailure,
  getCitiesRequest,
  getCitiesSuccess,
  getCitiesFailure,
  getCommunesRequest,
  getCommunesSuccess,
  getCommunesFailure,
  getNeighborhoodsRequest,
  getNeighborhoodsSuccess,
  getNeighborhoodsFailure,
  getDepartmentsByCountryRequest,
  getDepartmentsByCountrySuccess,
  getDepartmentsByCountryFailure,
  getCitiesByDepartmentRequest,
  getCitiesByDepartmentSuccess,
  getCitiesByDepartmentFailure,
  getCommunesByCityRequest,
  getCommunesByCitySuccess,
  getCommunesByCityFailure,
  getNeighborhoodsByCommuneRequest,
  getNeighborhoodsByCommuneSuccess,
  getNeighborhoodsByCommuneFailure,
  getDistrictsByDepartmentRequest,
  getDistrictsByDepartmentSuccess,
  getDistrictsByDepartmentFailure,
} = geoSlice.actions;
export default geoSlice.reducer;
