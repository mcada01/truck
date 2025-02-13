import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Login, PaginateOptions, PaginateResult, User} from '../types';

interface UserState {
  errorLoginRequest: boolean;
  requestingLoginRequest: boolean;
  successfulLoginRequest: boolean;
  dataLoginRequest: any,
  dataErrorLoginRequest: string | null;
  errorForgotPasswordRequest: boolean;
  requestingForgotPasswordRequest: boolean;
  successfulForgotPasswordRequest: boolean;
  dataForgotPasswordRequest: any,
  dataErrorForgotPasswordRequest: string | null;
  errorRecoverPasswordRequest: boolean;
  requestingRecoverPasswordRequest: boolean;
  successfulRecoverPasswordRequest: boolean;
  dataRecoverPasswordRequest: any,
  dataErrorRecoverPasswordRequest: string | null;
  errorChangePasswordRequest: boolean;
  requestingChangePasswordRequest: boolean;
  successfulChangePasswordRequest: boolean;
  dataChangePasswordRequest: any,
  dataErrorChangePasswordRequest: string | null;
  errorRestoreLoginRequest: boolean;
  requestingRestoreLoginRequest: boolean;
  successfulRestoreLoginRequest: boolean;
  dataRestoreLoginRequest: any,
  dataErrorRestoreLoginRequest: string | null;
  errorGetUsersRequest: boolean;
  requestingGetUsersRequest: boolean;
  successfulGetUsersRequest: boolean;
  dataGetUsersRequest: any,
  errorGetUserRequest: boolean;
  requestingGetUserRequest: boolean;
  successfulGetUserRequest: boolean;
  dataGetUserRequest: any,
  dataErrorGetUserRequest: string | null;
  dataErrorGetUsersRequest: string | null;
  errorCreateUserRequest: boolean;
  requestingCreateUserRequest: boolean;
  successfulCreateUserRequest: boolean;
  dataCreateUserRequest: any,
  dataErrorCreateUserRequest: string | null;
  errorUpdateUserRequest: boolean;
  requestingUpdateUserRequest: boolean;
  successfulUpdateUserRequest: boolean;
  dataUpdateUserRequest: any,
  dataErrorUpdateUserRequest: string | null;
  errorDeleteUserRequest: boolean;
  requestingDeleteUserRequest: boolean;
  successfulDeleteUserRequest: boolean;
  dataDeleteUserRequest: any,
  dataErrorDeleteUserRequest: string | null;
}

const initialState: UserState = {
  errorLoginRequest: false,
  requestingLoginRequest: false,
  successfulLoginRequest: false,
  dataLoginRequest: null,
  dataErrorLoginRequest: null,
  errorForgotPasswordRequest: false,
  requestingForgotPasswordRequest: false,
  successfulForgotPasswordRequest: false,
  dataForgotPasswordRequest: null,
  dataErrorForgotPasswordRequest: null,
  errorRecoverPasswordRequest: false,
  requestingRecoverPasswordRequest: false,
  successfulRecoverPasswordRequest: false,
  dataRecoverPasswordRequest: null,
  dataErrorRecoverPasswordRequest: null,
  errorChangePasswordRequest: false,
  requestingChangePasswordRequest: false,
  successfulChangePasswordRequest: false,
  dataChangePasswordRequest: null,
  dataErrorChangePasswordRequest: null,
  errorRestoreLoginRequest: false,
  requestingRestoreLoginRequest: false,
  successfulRestoreLoginRequest: false,
  dataRestoreLoginRequest: null,
  dataErrorRestoreLoginRequest: null,
  errorGetUsersRequest: false,
  requestingGetUsersRequest: false,
  successfulGetUsersRequest: false,
  dataGetUsersRequest: null,
  dataErrorGetUsersRequest: null,
  errorGetUserRequest: false,
  requestingGetUserRequest: false,
  successfulGetUserRequest: false,
  dataGetUserRequest: null,
  dataErrorGetUserRequest: null,
  errorCreateUserRequest: false,
  requestingCreateUserRequest: false,
  successfulCreateUserRequest: false,
  dataCreateUserRequest: null,
  dataErrorCreateUserRequest: null,
  errorUpdateUserRequest: false,
  requestingUpdateUserRequest: false,
  successfulUpdateUserRequest: false,
  dataUpdateUserRequest: null,
  dataErrorUpdateUserRequest: null,
  errorDeleteUserRequest: false,
  requestingDeleteUserRequest: false,
  successfulDeleteUserRequest: false,
  dataDeleteUserRequest: null,
  dataErrorDeleteUserRequest: null
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginRequest: (state, action: PayloadAction<Login>) => {
      state.requestingLoginRequest = true;
      state.errorLoginRequest = false;
      state.successfulLoginRequest = false;
      state.dataLoginRequest = null;
      state.dataErrorLoginRequest = null;
    },
    loginSuccess: (state, action: PayloadAction<User>) => {
      debugger
      state.dataLoginRequest = action.payload;
      state.requestingLoginRequest = false;
      state.successfulLoginRequest = true;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      debugger
      state.dataErrorLoginRequest = action.payload;
      state.errorLoginRequest = true;
      state.successfulLoginRequest = false;
    },
    loginReset: (state) => {
      state.requestingLoginRequest = false;
      state.errorLoginRequest = false;
      state.successfulLoginRequest = false;
      state.dataLoginRequest = null;
      state.dataErrorLoginRequest = null;
    },
    restoreLoginRequest: (state) => {
      state.requestingRestoreLoginRequest = true;
      state.errorRestoreLoginRequest = false;
      state.successfulRestoreLoginRequest = false;
      state.dataRestoreLoginRequest = null;
      state.dataErrorRestoreLoginRequest = null;
    },
    restoreLoginSuccess: (state, action: PayloadAction<User>) => {
      state.dataRestoreLoginRequest = action.payload;
      state.requestingRestoreLoginRequest = false;
      state.successfulRestoreLoginRequest = true;
    },
    restoreLoginFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorRestoreLoginRequest = action.payload;
      state.errorRestoreLoginRequest = true;
      state.successfulRestoreLoginRequest = false;
    },
    restoreLoginReset: (state) => {
      state.requestingRestoreLoginRequest = false;
      state.errorRestoreLoginRequest = false;
      state.successfulRestoreLoginRequest = false;
      state.dataRestoreLoginRequest = null;
      state.dataErrorRestoreLoginRequest = null;
    },
    forgotPasswordRequest: (state, action: PayloadAction<{ email_address: string }>) => {
      state.requestingForgotPasswordRequest = true;
      state.errorForgotPasswordRequest = false;
      state.successfulForgotPasswordRequest = false;
      state.dataForgotPasswordRequest = null;
      state.dataErrorForgotPasswordRequest = null;
    },
    forgotPasswordSuccess: (state, action: PayloadAction<any>) => {
      state.dataForgotPasswordRequest = action.payload;
      state.requestingForgotPasswordRequest = false;
      state.successfulForgotPasswordRequest = true;
    },
    forgotPasswordFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorForgotPasswordRequest = action.payload;
      state.errorForgotPasswordRequest = true;
      state.successfulForgotPasswordRequest = false;
    },
    forgotPasswordReset: (state) => {
      state.requestingForgotPasswordRequest = false;
      state.errorForgotPasswordRequest = false;
      state.successfulForgotPasswordRequest = false;
      state.dataForgotPasswordRequest = null;
      state.dataErrorForgotPasswordRequest = null;
    },
    recoverPasswordRequest: (state, action: PayloadAction<{ password: string, token: string }>) => {
      state.requestingRecoverPasswordRequest = true;
      state.errorRecoverPasswordRequest = false;
      state.successfulRecoverPasswordRequest = false;
      state.dataRecoverPasswordRequest = null;
      state.dataErrorRecoverPasswordRequest = null;
    },
    recoverPasswordSuccess: (state, action: PayloadAction<any>) => {
      state.dataRecoverPasswordRequest = action.payload;
      state.requestingRecoverPasswordRequest = false;
      state.successfulRecoverPasswordRequest = true;
    },
    recoverPasswordFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorRecoverPasswordRequest = action.payload;
      state.errorRecoverPasswordRequest = true;
      state.successfulRecoverPasswordRequest = false;
    },
    recoverPasswordReset: (state) => {
      state.requestingRecoverPasswordRequest = false;
      state.errorRecoverPasswordRequest = false;
      state.successfulRecoverPasswordRequest = false;
      state.dataRecoverPasswordRequest = null;
      state.dataErrorRecoverPasswordRequest = null;
    },
    changePasswordRequest: (state, action: PayloadAction<{ password: string, newPassword: string }>) => {
      state.requestingChangePasswordRequest = true;
      state.errorChangePasswordRequest = false;
      state.successfulChangePasswordRequest = false;
      state.dataChangePasswordRequest = null;
      state.dataErrorChangePasswordRequest = null;
    },
    changePasswordSuccess: (state, action: PayloadAction<any>) => {
      state.dataChangePasswordRequest = action.payload;
      state.requestingChangePasswordRequest = false;
      state.successfulChangePasswordRequest = true;
    },
    changePasswordFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorChangePasswordRequest = action.payload;
      state.errorChangePasswordRequest = true;
      state.successfulChangePasswordRequest = false;
    },
    changePasswordReset: (state) => {
      state.requestingChangePasswordRequest = false;
      state.errorChangePasswordRequest = false;
      state.successfulChangePasswordRequest = false;
      state.dataChangePasswordRequest = null;
      state.dataErrorChangePasswordRequest = null;
    },
    getUsersRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetUsersRequest = true;
      state.errorGetUsersRequest = false;
      state.successfulGetUsersRequest = false;
      state.dataGetUsersRequest = null;
      state.dataErrorGetUsersRequest = null;
    },
    getUsersSuccess: (state, action: PayloadAction<PaginateResult<User>>) => {
      state.dataGetUsersRequest = action.payload;
      state.requestingGetUsersRequest = false;
      state.successfulGetUsersRequest = true;
    },
    getUsersFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetUsersRequest = action.payload;
      state.errorGetUsersRequest = true;
      state.successfulGetUsersRequest = false;
    },
    getUsersReset: (state) => {
      state.requestingGetUsersRequest = false;
      state.errorGetUsersRequest = false;
      state.successfulGetUsersRequest = false;
      state.dataGetUsersRequest = null;
      state.dataErrorGetUsersRequest = null;
    },
    getUserRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetUserRequest = true;
      state.errorGetUserRequest = false;
      state.successfulGetUserRequest = false;
      state.dataGetUserRequest = null;
      state.dataErrorGetUserRequest = null;
    },
    getUserSuccess: (state, action: PayloadAction<User>) => {
      state.dataGetUserRequest = action.payload;
      state.requestingGetUserRequest = false;
      state.successfulGetUserRequest = true;
    },
    getUserFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetUserRequest = action.payload;
      state.errorGetUserRequest = true;
      state.successfulGetUserRequest = false;
    },
    getUserReset: (state) => {
      state.requestingGetUserRequest = false;
      state.errorGetUserRequest = false;
      state.successfulGetUserRequest = false;
      state.dataGetUserRequest = null;
      state.dataErrorGetUserRequest = null;
    },
    createUserRequest: (state, action: PayloadAction<User>) => {
      state.requestingCreateUserRequest = true;
      state.errorCreateUserRequest = false;
      state.successfulCreateUserRequest = false;
      state.dataCreateUserRequest = null;
      state.dataErrorCreateUserRequest = null;
    },
    createUserSuccess: (state, action: PayloadAction<User>) => {
      state.dataCreateUserRequest = action.payload;
      state.requestingCreateUserRequest = false;
      state.successfulCreateUserRequest = true;
    },
    createUserFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorCreateUserRequest = action.payload;
      state.errorCreateUserRequest = true;
      state.successfulCreateUserRequest = false;
    },
    createUserReset: (state) => {
      state.requestingCreateUserRequest = false;
      state.errorCreateUserRequest = false;
      state.successfulCreateUserRequest = false;
      state.dataCreateUserRequest = null;
      state.dataErrorCreateUserRequest = null;
    },
    updateUserRequest: (state, action: PayloadAction<{ idUser: string, userData: any }>) => {
      state.requestingUpdateUserRequest = true;
      state.errorUpdateUserRequest = false;
      state.successfulUpdateUserRequest = false;
      state.dataUpdateUserRequest = null;
      state.dataErrorUpdateUserRequest = null;
    },
    updateUserSuccess: (state, action: PayloadAction<User>) => {
      state.dataUpdateUserRequest = action.payload;
      state.requestingUpdateUserRequest = false;
      state.successfulUpdateUserRequest = true;
    },
    updateUserFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorUpdateUserRequest = action.payload;
      state.errorUpdateUserRequest = true;
      state.successfulUpdateUserRequest = false;
    },
    updateUserReset: (state) => {
      state.requestingUpdateUserRequest = false;
      state.errorUpdateUserRequest = false;
      state.successfulUpdateUserRequest = false;
      state.dataUpdateUserRequest = null;
      state.dataErrorUpdateUserRequest = null;
    },
    deleteUserRequest: (state, action: PayloadAction<any>) => {
      state.requestingDeleteUserRequest = true;
      state.errorDeleteUserRequest = false;
      state.successfulDeleteUserRequest = false;
      state.dataDeleteUserRequest = null;
      state.dataErrorDeleteUserRequest = null;
    },
    deleteUserSuccess: (state, action: PayloadAction<User>) => {
      state.dataDeleteUserRequest = action.payload;
      state.requestingDeleteUserRequest = false;
      state.successfulDeleteUserRequest = true;
    },
    deleteUserFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorDeleteUserRequest = action.payload;
      state.errorDeleteUserRequest = true;
      state.successfulDeleteUserRequest = false;
    },
    deleteUserReset: (state) => {
      state.requestingDeleteUserRequest = false;
      state.errorDeleteUserRequest = false;
      state.successfulDeleteUserRequest = false;
      state.dataDeleteUserRequest = null;
      state.dataErrorDeleteUserRequest = null;
    }
  }
});

export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  loginReset,
  forgotPasswordRequest,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  forgotPasswordReset,
  recoverPasswordRequest,
  recoverPasswordSuccess,
  recoverPasswordFailure,
  recoverPasswordReset,
  changePasswordRequest,
  changePasswordSuccess,
  changePasswordFailure,
  changePasswordReset,
  restoreLoginRequest,
  restoreLoginSuccess,
  restoreLoginFailure,
  restoreLoginReset,
  createUserReset,
  getUsersRequest,
  getUsersSuccess,
  getUsersFailure,
  getUsersReset,
  getUserRequest,
  getUserSuccess,
  getUserFailure,
  getUserReset,
  createUserRequest,
  createUserSuccess,
  createUserFailure,
  updateUserRequest,
  updateUserSuccess,
  updateUserFailure,
  updateUserReset,
  deleteUserRequest,
  deleteUserSuccess,
  deleteUserFailure,
  deleteUserReset
} = userSlice.actions;
export default userSlice.reducer;
