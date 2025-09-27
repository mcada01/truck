//import { combineReducers } from '@reduxjs/toolkit';
//import counterReducer from './counterSlice';

//const rootReducer = combineReducers({
//counter: counterReducer,
//});

//export default rootReducer;
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import usersReducer from "./userSlice";
import rolesReducer from "./roleSlice";
import permissionsReducer from "./permissionSlice";
import loaderReducer from "./loader";
import alertReducer from "./alertSlice";
import dashboardReducer from "./dashboardSlice";
import geoReducer from "./geoSlice";
import amenitiesReducer from "./amenitySlice";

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
