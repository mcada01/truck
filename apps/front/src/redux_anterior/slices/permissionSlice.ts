import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, PaginateResult, Permission} from '../types';

interface PermissionState {
  errorGetPermissionsRequest: boolean;
  requestingGetPermissionsRequest: boolean;
  successfulGetPermissionsRequest: boolean;
  dataGetPermissionsRequest: any,
  errorGetPermissionRequest: boolean;
  requestingGetPermissionRequest: boolean;
  successfulGetPermissionRequest: boolean;
  dataGetPermissionRequest: any,
  dataErrorGetPermissionRequest: string | null;
  dataErrorGetPermissionsRequest: string | null;
  errorCreatePermissionRequest: boolean;
  requestingCreatePermissionRequest: boolean;
  successfulCreatePermissionRequest: boolean;
  dataCreatePermissionRequest: any,
  dataErrorCreatePermissionRequest: string | null;
  errorUpdatePermissionRequest: boolean;
  requestingUpdatePermissionRequest: boolean;
  successfulUpdatePermissionRequest: boolean;
  dataUpdatePermissionRequest: any,
  dataErrorUpdatePermissionRequest: string | null;
  errorDeletePermissionRequest: boolean;
  requestingDeletePermissionRequest: boolean;
  successfulDeletePermissionRequest: boolean;
  dataDeletePermissionRequest: any,
  dataErrorDeletePermissionRequest: string | null;
}

const initialState: PermissionState = {
  errorGetPermissionsRequest: false,
  requestingGetPermissionsRequest: false,
  successfulGetPermissionsRequest: false,
  dataGetPermissionsRequest: null,
  dataErrorGetPermissionsRequest: null,
  errorGetPermissionRequest: false,
  requestingGetPermissionRequest: false,
  successfulGetPermissionRequest: false,
  dataGetPermissionRequest: null,
  dataErrorGetPermissionRequest: null,
  errorCreatePermissionRequest: false,
  requestingCreatePermissionRequest: false,
  successfulCreatePermissionRequest: false,
  dataCreatePermissionRequest: null,
  dataErrorCreatePermissionRequest: null,
  errorUpdatePermissionRequest: false,
  requestingUpdatePermissionRequest: false,
  successfulUpdatePermissionRequest: false,
  dataUpdatePermissionRequest: null,
  dataErrorUpdatePermissionRequest: null,
  errorDeletePermissionRequest: false,
  requestingDeletePermissionRequest: false,
  successfulDeletePermissionRequest: false,
  dataDeletePermissionRequest: null,
  dataErrorDeletePermissionRequest: null
};

export const permissionSlice = createSlice({
  name: 'permission',
  initialState,
  reducers: {
    getPermissionsRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetPermissionsRequest = true;
      state.errorGetPermissionsRequest = false;
      state.successfulGetPermissionsRequest = false;
      state.dataGetPermissionsRequest = null;
      state.dataErrorGetPermissionsRequest = null;
    },
    getPermissionsSuccess: (state, action: PayloadAction<PaginateResult<Permission>>) => {
      state.dataGetPermissionsRequest = action.payload;
      state.requestingGetPermissionsRequest = false;
      state.successfulGetPermissionsRequest = true;
    },
    getPermissionsFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetPermissionsRequest = action.payload;
      state.errorGetPermissionsRequest = true;
      state.successfulGetPermissionsRequest = false;
    },
    getPermissionsReset: (state) => {
      state.requestingGetPermissionsRequest = false;
      state.errorGetPermissionsRequest = false;
      state.successfulGetPermissionsRequest = false;
      state.dataGetPermissionsRequest = null;
      state.dataErrorGetPermissionsRequest = null;
    },

    getPermissionRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetPermissionRequest = true;
      state.errorGetPermissionRequest = false;
      state.successfulGetPermissionRequest = false;
      state.dataGetPermissionRequest = null;
      state.dataErrorGetPermissionRequest = null;
    },
    getPermissionSuccess: (state, action: PayloadAction<Permission>) => {
      state.dataGetPermissionRequest = action.payload;
      state.requestingGetPermissionRequest = false;
      state.successfulGetPermissionRequest = true;
    },
    getPermissionFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetPermissionRequest = action.payload;
      state.errorGetPermissionRequest = true;
      state.successfulGetPermissionRequest = false;
    },
    getPermissionReset: (state) => {
      state.requestingGetPermissionRequest = false;
      state.errorGetPermissionRequest = false;
      state.successfulGetPermissionRequest = false;
      state.dataGetPermissionRequest = null;
      state.dataErrorGetPermissionRequest = null;
    },

    createPermissionRequest: (state, action: PayloadAction<Permission>) => {
      state.requestingCreatePermissionRequest = true;
      state.errorCreatePermissionRequest = false;
      state.successfulCreatePermissionRequest = false;
      state.dataCreatePermissionRequest = null;
      state.dataErrorCreatePermissionRequest = null;
    },
    createPermissionSuccess: (state, action: PayloadAction<Permission>) => {
      state.dataCreatePermissionRequest = action.payload;
      state.requestingCreatePermissionRequest = false;
      state.successfulCreatePermissionRequest = true;
    },
    createPermissionFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorCreatePermissionRequest = action.payload;
      state.errorCreatePermissionRequest = true;
      state.successfulCreatePermissionRequest = false;
    },
    createPermissionReset: (state) => {
      state.requestingCreatePermissionRequest = false;
      state.errorCreatePermissionRequest = false;
      state.successfulCreatePermissionRequest = false;
      state.dataCreatePermissionRequest = null;
      state.dataErrorCreatePermissionRequest = null;
    },
    updatePermissionRequest: (state, action: PayloadAction<{ idPermission: string, permissionData: any }>) => {
      state.requestingUpdatePermissionRequest = true;
      state.errorUpdatePermissionRequest = false;
      state.successfulUpdatePermissionRequest = false;
      state.dataUpdatePermissionRequest = null;
      state.dataErrorUpdatePermissionRequest = null;
    },
    updatePermissionSuccess: (state, action: PayloadAction<Permission>) => {
      state.dataUpdatePermissionRequest = action.payload;
      state.requestingUpdatePermissionRequest = false;
      state.successfulUpdatePermissionRequest = true;
    },
    updatePermissionFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorUpdatePermissionRequest = action.payload;
      state.errorUpdatePermissionRequest = true;
      state.successfulUpdatePermissionRequest = false;
    },
    updatePermissionReset: (state) => {
      state.requestingUpdatePermissionRequest = false;
      state.errorUpdatePermissionRequest = false;
      state.successfulUpdatePermissionRequest = false;
      state.dataUpdatePermissionRequest = null;
      state.dataErrorUpdatePermissionRequest = null;
    },
    deletePermissionRequest: (state, action: PayloadAction<any>) => {
      state.requestingDeletePermissionRequest = true;
      state.errorDeletePermissionRequest = false;
      state.successfulDeletePermissionRequest = false;
      state.dataDeletePermissionRequest = null;
      state.dataErrorDeletePermissionRequest = null;
    },
    deletePermissionSuccess: (state, action: PayloadAction<Permission>) => {
      state.dataDeletePermissionRequest = action.payload;
      state.requestingDeletePermissionRequest = false;
      state.successfulDeletePermissionRequest = true;
    },
    deletePermissionFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorDeletePermissionRequest = action.payload;
      state.errorDeletePermissionRequest = true;
      state.successfulDeletePermissionRequest = false;
    },
    deletePermissionReset: (state) => {
      state.requestingDeletePermissionRequest = false;
      state.errorDeletePermissionRequest = false;
      state.successfulDeletePermissionRequest = false;
      state.dataDeletePermissionRequest = null;
      state.dataErrorDeletePermissionRequest = null;
    }
  }
});

export const {
  getPermissionsRequest,
  getPermissionsSuccess,
  getPermissionsFailure,
  getPermissionsReset,
  getPermissionRequest,
  getPermissionSuccess,
  getPermissionFailure,
  getPermissionReset,
  createPermissionRequest,
  createPermissionSuccess,
  createPermissionFailure,
  createPermissionReset,
  updatePermissionRequest,
  updatePermissionSuccess,
  updatePermissionFailure,
  updatePermissionReset,
  deletePermissionRequest,
  deletePermissionSuccess,
  deletePermissionFailure,
  deletePermissionReset
} = permissionSlice.actions;
export default permissionSlice.reducer;
