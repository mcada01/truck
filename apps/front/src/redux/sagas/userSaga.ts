import {
  changePassword,
  createUser,
  deleteUser,
  forgotPassword,
  getUser,
  getUsers,
  loginUser,
  recoverPassword,
  restoreLoginUser,
  updateUser,
} from "../api";
import { setLoading } from "../slices/loader";
import { PayloadAction } from "@reduxjs/toolkit";
import { Login, PaginateOptions, User } from "../types";
import { call, put, takeLatest } from "redux-saga/effects";
import {
  changePasswordFailure,
  changePasswordRequest,
  changePasswordSuccess,
  createUserFailure,
  createUserRequest,
  createUserSuccess,
  deleteUserFailure,
  deleteUserRequest,
  deleteUserSuccess,
  forgotPasswordFailure,
  forgotPasswordRequest,
  forgotPasswordSuccess,
  getUserFailure,
  getUserRequest,
  getUsersFailure,
  getUsersRequest,
  getUsersSuccess,
  getUserSuccess,
  loginFailure,
  loginRequest,
  loginSuccess,
  recoverPasswordFailure,
  recoverPasswordRequest,
  recoverPasswordSuccess,
  restoreLoginFailure,
  restoreLoginRequest,
  restoreLoginSuccess,
  updateUserFailure,
  updateUserRequest,
  updateUserSuccess,
} from "../slices/userSlice";
import { setPermissions, setUser } from "../slices/authSlice";
import AsyncStorage from '@react-native-async-storage/async-storage';

function* loginSaga(action: PayloadAction<Login>): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(loginUser, action.payload);
    const { user, payload } = response;
    const { role } = user;

    const permissions = role.permissionsRoles
      .filter((elem: any) => {
        return elem.permission && elem.permission.key;
      })
      .map((elem: any) => {
        return elem.permission.key;
      });

    if (permissions.length > 0 && permissions.includes("see-dashboard")) {
      yield call([AsyncStorage, 'setItem'], "access_token", payload.accessToken);
      yield put(setUser(user));
      yield put(setPermissions(permissions));
      yield put(loginSuccess(user));
      yield put(setLoading(false));
    } else {
      yield put(loginFailure("No tienes permisos asociados"));
      yield put(setLoading(false));
    }
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const { status, data } = error.response;
      if (status === 401 && data.message === "Invalid username or password") {
        message = "Usuario o contraseña invalido";
      }
    }
    yield put(loginFailure(message));
    yield put(setLoading(false));
  }
}

function* forgotPasswordSaga(
  action: PayloadAction<{ email_address: string }>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(forgotPassword, action.payload);
    yield put(forgotPasswordSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const { status, data } = error.response;
      if (status === 403 && data.message === "User not registered") {
        message = "Usuario no registrado";
      }
    }
    yield put(forgotPasswordFailure(message));
    yield put(setLoading(false));
  }
}

function* recoverPasswordSaga(
  action: PayloadAction<{ token: string; password: string }>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(recoverPassword, action.payload);
    yield put(recoverPasswordSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const { status, data } = error.response;
      if (status === 404 && data.message === "Token not exist") {
        message = "Token no existe";
      }
      if (status === 403 && data.message === "User not registered") {
        message = "Usuario no registrado";
      }
    }
    yield put(recoverPasswordFailure(message));
    yield put(setLoading(false));
  }
}

function* changePasswordSaga(
  action: PayloadAction<{ newPassword: string; oldPassword: string }>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(changePassword, action.payload);
    yield put(changePasswordSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const { status, data } = error.response;
      if (status === 400 && data.message === "User password do not match") {
        message = "La contraseña de usuario no coincide";
      }
      if (status === 403 && data.message === "User not registered") {
        message = "Usuario no registrado";
      }
    }
    yield put(changePasswordFailure(message));
    yield put(setLoading(false));
  }
}

function* restoreLoginSaga(
  action: PayloadAction<string>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(restoreLoginUser);
    const { role } = response.user;

    const permissions = role.permissionsRoles
      .filter((elem: any) => {
        return elem.permission && elem.permission.key;
      })
      .map((elem: any) => {
        return elem.permission.key;
      });

    if (permissions.length > 0) {
      yield put(setUser(response.user));
      yield put(setPermissions(permissions));
      yield put(restoreLoginSuccess(response));
      yield put(setLoading(false));
    } else {
      yield put(setPermissions([]));
      yield put(restoreLoginFailure("No tienes permisos asociados"));
      yield put(setLoading(false));
    }
  } catch (error: any) {
    yield put(restoreLoginFailure(error.message));
    yield put(setPermissions([]));
    yield put(setLoading(false));
  }
}

function* getUsersSaga(
  action: PayloadAction<PaginateOptions>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(getUsers, action.payload);
    yield put(getUsersSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getUsersFailure(error.message));
    yield put(setLoading(false));
  }
}

function* getUserSaga(
  action: PayloadAction<string>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(getUser, action.payload);
    yield put(getUserSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(getUserFailure(error.message));
    yield put(setLoading(false));
  }
}

function* createUsersSaga(
  action: PayloadAction<User>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(createUser, action.payload);
    yield put(createUserSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const { status, data } = error.response;
      if (
        status === 409 &&
        data.message === "This email already exists to other user."
      ) {
        message = "Este correo electrónico ya existe para otro usuario.";
      }
      if (
        status === 409 &&
        data.message === "This name already exists to other user."
      ) {
        message = "Este nombre ya existe para otro usuario.";
      }
      if (
        status === 409 &&
        data.message === "This phone number already exists to other user."
      ) {
        message = "Este número de teléfono ya existe para otro usuario.";
      }
    }
    yield put(createUserFailure(message));
    yield put(setLoading(false));
  }
}

function* updateUsersSaga(
  action: PayloadAction<{ idUser: number; userData: User }>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const users = yield call(updateUser, action.payload);
    yield put(updateUserSuccess(users));
    yield put(setLoading(false));
  } catch (error: any) {
    let message = error.message;
    if (error.response) {
      const { status, data } = error.response;
      if (
        status === 409 &&
        data.message === "This email already exists to other user."
      ) {
        message = "Este correo electrónico ya existe para otro usuario.";
      }
      if (
        status === 409 &&
        data.message === "This document already exists to other user."
      ) {
        message = "Este documento ya existe para otro usuario.";
      }
      if (
        status === 409 &&
        data.message === "This name already exists to other user."
      ) {
        message = "Este nombre ya existe para otro usuario.";
      }
      if (
        status === 409 &&
        data.message === "This phone number already exists to other user."
      ) {
        message = "Este número de teléfono ya existe para otro usuario.";
      }
    }
    yield put(updateUserFailure(message));
    yield put(setLoading(false));
  }
}

function* deleteUserSaga(
  action: PayloadAction<string>
): Generator<any, void, any> {
  try {
    yield put(setLoading(true));
    const response = yield call(deleteUser, action.payload);
    yield put(deleteUserSuccess(response));
    yield put(setLoading(false));
  } catch (error: any) {
    yield put(deleteUserFailure(error.message));
    yield put(setLoading(false));
  }
}

export function* watchUser() {
  yield takeLatest(loginRequest.type, loginSaga);
  yield takeLatest(getUsersRequest.type, getUsersSaga);
  yield takeLatest(getUserRequest.type, getUserSaga);
  yield takeLatest(deleteUserRequest.type, deleteUserSaga);
  yield takeLatest(updateUserRequest.type, updateUsersSaga);
  yield takeLatest(createUserRequest.type, createUsersSaga);
  yield takeLatest(restoreLoginRequest.type, restoreLoginSaga);
  yield takeLatest(forgotPasswordRequest.type, forgotPasswordSaga);
  yield takeLatest(recoverPasswordRequest.type, recoverPasswordSaga);
  yield takeLatest(changePasswordRequest.type, changePasswordSaga);
}
