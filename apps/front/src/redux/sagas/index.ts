//import { all } from 'redux-saga/effects';
//import counterSaga from './counterSaga';

//export default function* rootSaga() {
  //yield all([counterSaga()]);
//}

import { all } from "redux-saga/effects";
import { watchUser } from "./userSaga";
import { watchRole } from "./roleSaga";
import { watchPermission } from "./permissionSaga";
import { watchDashboard } from "./dashboardSaga";
import { watchGeo } from "./geoSaga";
import { watchAmenity } from "./amenitySaga";

export default function* rootSaga() {
  yield all([
    watchUser(),
    watchRole(),
    watchPermission(),
    watchDashboard(),
    watchGeo(),
    watchAmenity(),
  ]);
}
