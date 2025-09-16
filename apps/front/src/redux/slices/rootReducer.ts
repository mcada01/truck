import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import usersReducer from "./userSlice.ts";
import rolesReducer from "./roleSlice.ts";
import permissionsReducer from "./permissionSlice.ts";
import loaderReducer from "./loader.ts";
import alertReducer from "./alertSlice.ts";
import dashboardReducer from "./dashboardSlice.ts";
import geoReducer from "./geoSlice.ts";
import amenitiesReducer from "./amenitySlice.ts";

const rootReducer = combineReducers({
  auth: authReducer,
  users: usersReducer,
  roles: rolesReducer,
  alert: alertReducer,
  loader: loaderReducer,
  permissions: permissionsReducer,
  dashboard: dashboardReducer,
  geos: geoReducer,
  amenities: amenitiesReducer,
});

export default rootReducer;
