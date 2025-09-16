import {getAmenities} from '../api';
import {setLoading} from '../slices/loader.ts';
import {PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, Amenity} from '../types';
import {call, put, takeLatest} from 'redux-saga/effects';
import {
getAmenitiesFailure,
getAmenitiesRequest,
getAmenitiesSuccess,
} from '../slices/amenitySlice.ts';

function* getAmenitiesSaga (action: PayloadAction<PaginateOptions>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const amenities = yield call(getAmenities, action.payload);
    yield put(getAmenitiesSuccess(amenities));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getAmenitiesFailure(error.message));
    yield put(setLoading(false));
  }
}

export function* watchAmenity () {
  yield takeLatest(getAmenitiesRequest.type, getAmenitiesSaga);
}
