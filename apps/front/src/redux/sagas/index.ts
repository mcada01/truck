import { all } from "redux-saga/effects";
import { watchUser } from "./userSaga.ts";
import { watchRole } from "./roleSaga.ts";
import { watchPermission } from "./permissionSaga.ts";
import { watchDashboard } from "./dashboardSaga.ts";
import { watchGeo } from "./geoSaga.ts";
import { watchAmenity } from "./amenitySaga.ts";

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
