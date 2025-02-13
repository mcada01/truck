import { setLoading } from "../slices/loader.ts";
import { PayloadAction } from "@reduxjs/toolkit";
import { PaginateOptions } from "../types";
import { call, put, takeLatest } from "redux-saga/effects";
import {
  getCitiesByDepartmentFailure,
  getCitiesByDepartmentRequest,
  getCitiesByDepartmentSuccess,
  getCitiesFailure,
  getCitiesRequest,
  getCitiesSuccess,
  getCommunesByCityFailure,
  getCommunesByCityRequest,
  getCommunesByCitySuccess,
  getCommunesFailure,
  getCommunesRequest,
  getCommunesSuccess,
  getCountriesFailure,
  getCountriesRequest,
  getCountriesSuccess,
  getDepartmentsByCountryFailure,
  getDepartmentsByCountryRequest,
  getDepartmentsByCountrySuccess,
  getDistrictsByDepartmentFailure,
  getDistrictsByDepartmentRequest,
  getDistrictsByDepartmentSuccess,
  getNeighborhoodsByCommuneFailure,
  getNeighborhoodsByCommuneRequest,
  getNeighborhoodsByCommuneSuccess,
  getNeighborhoodsFailure,
  getNeighborhoodsRequest,
  getNeighborhoodsSuccess,
} from "../slices/geoSlice.ts";
import {
  getCities,
  getCitiesByDepartment,
  getCommunes,
  getCommunesByCity,
  getCountries,
  getDepartmentsByCountry,
  getDistrictsByDepartment,
  getNeighborhoods,
  getNeighborhoodsByCommune,
} from "../api/geoApi.ts";

function* getCountriesSaga(
  action: PayloadAction<PaginateOptions>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const countries = yield call(getCountries, action.payload);
    yield put(getCountriesSuccess(countries));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getCountriesFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getCitiesSaga(
  action: PayloadAction<PaginateOptions>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const cities = yield call(getCities, action.payload);
    yield put(getCitiesSuccess(cities));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getCitiesFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getCommunesSaga(
  action: PayloadAction<PaginateOptions>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const communes = yield call(getCommunes, action.payload);
    yield put(getCommunesSuccess(communes));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getCommunesFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getNeighborhoodsSaga(
  action: PayloadAction<PaginateOptions>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const neighborhoods = yield call(getNeighborhoods, action.payload);
    yield put(getNeighborhoodsSuccess(neighborhoods));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getNeighborhoodsFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getDepartmentsByCountrySaga(
  action: PayloadAction<any>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const neighborhoods = yield call(getDepartmentsByCountry, action.payload);
    yield put(getDepartmentsByCountrySuccess(neighborhoods));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getDepartmentsByCountryFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getCitiesByDepartmentSaga(
  action: PayloadAction<any>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const neighborhoods = yield call(getCitiesByDepartment, action.payload);
    yield put(getCitiesByDepartmentSuccess(neighborhoods));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getCitiesByDepartmentFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getCommunesByCitySaga(
  action: PayloadAction<any>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const neighborhoods = yield call(getCommunesByCity, action.payload);
    yield put(getCommunesByCitySuccess(neighborhoods));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getCommunesByCityFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getNeighborhoodsByCommuneSaga(
  action: PayloadAction<any>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const neighborhoods = yield call(getNeighborhoodsByCommune, action.payload);
    yield put(getNeighborhoodsByCommuneSuccess(neighborhoods));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getNeighborhoodsByCommuneFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getDistrictsByDepartmentSaga(
  action: PayloadAction<any>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const neighborhoods = yield call(getDistrictsByDepartment, action.payload);
    yield put(getDistrictsByDepartmentSuccess(neighborhoods));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getDistrictsByDepartmentFailure(error.message));
    yield put(setLoading(false));
  }
}

export function* watchGeo() {
  yield takeLatest(getCountriesRequest.type, getCountriesSaga);
  yield takeLatest(getCitiesRequest.type, getCitiesSaga);
  yield takeLatest(getCommunesRequest.type, getCommunesSaga);
  yield takeLatest(getNeighborhoodsRequest.type, getNeighborhoodsSaga);
  yield takeLatest(
    getDepartmentsByCountryRequest.type,
    getDepartmentsByCountrySaga
  );
  yield takeLatest(
    getCitiesByDepartmentRequest.type,
    getCitiesByDepartmentSaga
  );
  yield takeLatest(getCommunesByCityRequest.type, getCommunesByCitySaga);
  yield takeLatest(
    getNeighborhoodsByCommuneRequest.type,
    getNeighborhoodsByCommuneSaga
  );
  yield takeLatest(
    getDistrictsByDepartmentRequest.type,
    getDistrictsByDepartmentSaga
  );
}
