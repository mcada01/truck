import { all } from "redux-saga/effects";
import { watchUser } from "./userSaga";
import { watchRole } from "./roleSaga";
import { watchPermission } from "./permissionSaga";
import { watchDashboard } from "./dashboardSaga";
import { watchGeo } from "./geoSaga";
import { watchAmenity } from "./amenitySaga";
import { watchParking } from "./parkingSaga";
import { watchVehicle } from "./vehicleSaga";
import { watchBooking } from "./bookingSaga";

export default function* rootSaga() {
  yield all([
    watchUser(),
    watchRole(),
    watchPermission(),
    watchDashboard(),
    watchGeo(),
    watchAmenity(),
    watchParking(),
    watchVehicle(),
    watchBooking(),
  ]);
}
