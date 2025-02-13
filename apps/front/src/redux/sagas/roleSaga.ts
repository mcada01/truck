import {createRole, deleteRole, getRole, getRoles, updateRole} from '../api';
import {setLoading} from '../slices/loader.ts';
import {PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, Role} from '../types';
import {call, put, takeLatest} from 'redux-saga/effects';
import {
  createRoleFailure,
  createRoleRequest,
  createRoleSuccess,
  deleteRoleFailure,
  deleteRoleRequest,
  deleteRoleSuccess,
  getRoleFailure,
  getRoleRequest,
  getRolesFailure,
  getRolesRequest,
  getRolesSuccess,
  getRoleSuccess,
  updateRoleFailure,
  updateRoleRequest,
  updateRoleSuccess
} from '../slices/roleSlice.ts';

function* getRolesSaga (action: PayloadAction<PaginateOptions>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(getRoles, action.payload);
    yield put(getRolesSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getRolesFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getRoleSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(getRole, action.payload);
    yield put(getRoleSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getRoleFailure(error.message));
    yield put(setLoading(false));
  }
}

function* createRolesSaga (action: PayloadAction<Role>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(createRole, action.payload);
    yield put(createRoleSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const {status, data} = error.response;
      if (status === 302 && data.message === 'Role already exists') {
        message = 'El rol ya existe';
      }
    }
    yield put(createRoleFailure(message));
    yield put(setLoading(false));
  }
}

function* updateRolesSaga (action: PayloadAction<{ idRole: number; roleData: Role; }>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(updateRole, action.payload);
    yield put(updateRoleSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const {status, data} = error.response;
      if (status === 302 && data.message === 'Role already exists') {
        message = 'El rol ya existe';
      }
    }
    yield put(updateRoleFailure(message));
    yield put(setLoading(false));
  }
}

function* deleteRoleSaga (action: PayloadAction<string>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(deleteRole, action.payload);
    yield put(deleteRoleSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(deleteRoleFailure(error.message));
    yield put(setLoading(false));
  }
}

export function* watchRole () {
  yield takeLatest(getRolesRequest.type, getRolesSaga);
  yield takeLatest(getRoleRequest.type, getRoleSaga);
  yield takeLatest(deleteRoleRequest.type, deleteRoleSaga);
  yield takeLatest(updateRoleRequest.type, updateRolesSaga);
  yield takeLatest(createRoleRequest.type, createRolesSaga);
}
