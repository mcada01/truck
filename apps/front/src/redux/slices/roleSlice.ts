import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {PaginateOptions, PaginateResult, Role} from '../types';

interface RoleState {
  errorGetRolesRequest: boolean;
  requestingGetRolesRequest: boolean;
  successfulGetRolesRequest: boolean;
  dataGetRolesRequest: any,
  errorGetRoleRequest: boolean;
  requestingGetRoleRequest: boolean;
  successfulGetRoleRequest: boolean;
  dataGetRoleRequest: any,
  dataErrorGetRoleRequest: string | null;
  dataErrorGetRolesRequest: string | null;
  errorCreateRoleRequest: boolean;
  requestingCreateRoleRequest: boolean;
  successfulCreateRoleRequest: boolean;
  dataCreateRoleRequest: any,
  dataErrorCreateRoleRequest: string | null;
  errorUpdateRoleRequest: boolean;
  requestingUpdateRoleRequest: boolean;
  successfulUpdateRoleRequest: boolean;
  dataUpdateRoleRequest: any,
  dataErrorUpdateRoleRequest: string | null;
  errorDeleteRoleRequest: boolean;
  requestingDeleteRoleRequest: boolean;
  successfulDeleteRoleRequest: boolean;
  dataDeleteRoleRequest: any,
  dataErrorDeleteRoleRequest: string | null;
}

const initialState: RoleState = {
  errorGetRolesRequest: false,
  requestingGetRolesRequest: false,
  successfulGetRolesRequest: false,
  dataGetRolesRequest: null,
  dataErrorGetRolesRequest: null,
  errorGetRoleRequest: false,
  requestingGetRoleRequest: false,
  successfulGetRoleRequest: false,
  dataGetRoleRequest: null,
  dataErrorGetRoleRequest: null,
  errorCreateRoleRequest: false,
  requestingCreateRoleRequest: false,
  successfulCreateRoleRequest: false,
  dataCreateRoleRequest: null,
  dataErrorCreateRoleRequest: null,
  errorUpdateRoleRequest: false,
  requestingUpdateRoleRequest: false,
  successfulUpdateRoleRequest: false,
  dataUpdateRoleRequest: null,
  dataErrorUpdateRoleRequest: null,
  errorDeleteRoleRequest: false,
  requestingDeleteRoleRequest: false,
  successfulDeleteRoleRequest: false,
  dataDeleteRoleRequest: null,
  dataErrorDeleteRoleRequest: null
};

export const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    getRolesRequest: (state, action: PayloadAction<PaginateOptions>) => {
      state.requestingGetRolesRequest = true;
      state.errorGetRolesRequest = false;
      state.successfulGetRolesRequest = false;
      state.dataGetRolesRequest = null;
      state.dataErrorGetRolesRequest = null;
    },
    getRolesSuccess: (state, action: PayloadAction<PaginateResult<Role>>) => {
      state.dataGetRolesRequest = action.payload;
      state.requestingGetRolesRequest = false;
      state.successfulGetRolesRequest = true;
    },
    getRolesFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetRolesRequest = action.payload;
      state.errorGetRolesRequest = true;
      state.successfulGetRolesRequest = false;
    },
    getRolesReset: (state) => {
      state.requestingGetRolesRequest = false;
      state.errorGetRolesRequest = false;
      state.successfulGetRolesRequest = false;
      state.dataGetRolesRequest = null;
      state.dataErrorGetRolesRequest = null;
    },

    getRoleRequest: (state, action: PayloadAction<any>) => {
      state.requestingGetRoleRequest = true;
      state.errorGetRoleRequest = false;
      state.successfulGetRoleRequest = false;
      state.dataGetRoleRequest = null;
      state.dataErrorGetRoleRequest = null;
    },
    getRoleSuccess: (state, action: PayloadAction<Role>) => {
      state.dataGetRoleRequest = action.payload;
      state.requestingGetRoleRequest = false;
      state.successfulGetRoleRequest = true;
    },
    getRoleFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorGetRoleRequest = action.payload;
      state.errorGetRoleRequest = true;
      state.successfulGetRoleRequest = false;
    },
    getRoleReset: (state) => {
      state.requestingGetRoleRequest = false;
      state.errorGetRoleRequest = false;
      state.successfulGetRoleRequest = false;
      state.dataGetRoleRequest = null;
      state.dataErrorGetRoleRequest = null;
    },

    createRoleRequest: (state, action: PayloadAction<Role>) => {
      state.requestingCreateRoleRequest = true;
      state.errorCreateRoleRequest = false;
      state.successfulCreateRoleRequest = false;
      state.dataCreateRoleRequest = null;
      state.dataErrorCreateRoleRequest = null;
    },
    createRoleSuccess: (state, action: PayloadAction<Role>) => {
      state.dataCreateRoleRequest = action.payload;
      state.requestingCreateRoleRequest = false;
      state.successfulCreateRoleRequest = true;
    },
    createRoleFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorCreateRoleRequest = action.payload;
      state.errorCreateRoleRequest = true;
      state.successfulCreateRoleRequest = false;
    },
    createRoleReset: (state) => {
      state.requestingCreateRoleRequest = false;
      state.errorCreateRoleRequest = false;
      state.successfulCreateRoleRequest = false;
      state.dataCreateRoleRequest = null;
      state.dataErrorCreateRoleRequest = null;
    },
    updateRoleRequest: (state, action: PayloadAction<{ idRole: string, roleData: any }>) => {
      state.requestingUpdateRoleRequest = true;
      state.errorUpdateRoleRequest = false;
      state.successfulUpdateRoleRequest = false;
      state.dataUpdateRoleRequest = null;
      state.dataErrorUpdateRoleRequest = null;
    },
    updateRoleSuccess: (state, action: PayloadAction<Role>) => {
      state.dataUpdateRoleRequest = action.payload;
      state.requestingUpdateRoleRequest = false;
      state.successfulUpdateRoleRequest = true;
    },
    updateRoleFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorUpdateRoleRequest = action.payload;
      state.errorUpdateRoleRequest = true;
      state.successfulUpdateRoleRequest = false;
    },
    updateRoleReset: (state) => {
      state.requestingUpdateRoleRequest = false;
      state.errorUpdateRoleRequest = false;
      state.successfulUpdateRoleRequest = false;
      state.dataUpdateRoleRequest = null;
      state.dataErrorUpdateRoleRequest = null;
    },
    deleteRoleRequest: (state, action: PayloadAction<any>) => {
      state.requestingDeleteRoleRequest = true;
      state.errorDeleteRoleRequest = false;
      state.successfulDeleteRoleRequest = false;
      state.dataDeleteRoleRequest = null;
      state.dataErrorDeleteRoleRequest = null;
    },
    deleteRoleSuccess: (state, action: PayloadAction<Role>) => {
      state.dataDeleteRoleRequest = action.payload;
      state.requestingDeleteRoleRequest = false;
      state.successfulDeleteRoleRequest = true;
    },
    deleteRoleFailure: (state, action: PayloadAction<string>) => {
      state.dataErrorDeleteRoleRequest = action.payload;
      state.errorDeleteRoleRequest = true;
      state.successfulDeleteRoleRequest = false;
    },
    deleteRoleReset: (state) => {
      state.requestingDeleteRoleRequest = false;
      state.errorDeleteRoleRequest = false;
      state.successfulDeleteRoleRequest = false;
      state.dataDeleteRoleRequest = null;
      state.dataErrorDeleteRoleRequest = null;
    }
  }
});

export const {
  getRolesRequest,
  getRolesSuccess,
  getRolesFailure,
  getRolesReset,
  getRoleRequest,
  getRoleSuccess,
  getRoleFailure,
  getRoleReset,
  createRoleRequest,
  createRoleSuccess,
  createRoleFailure,
  createRoleReset,
  updateRoleRequest,
  updateRoleSuccess,
  updateRoleFailure,
  updateRoleReset,
  deleteRoleRequest,
  deleteRoleSuccess,
  deleteRoleFailure,
  deleteRoleReset
} = roleSlice.actions;
export default roleSlice.reducer;
