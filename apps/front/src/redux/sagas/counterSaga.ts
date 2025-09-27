import { delay, put, takeEvery } from 'redux-saga/effects';
import { increment } from '../slices/counterSlice';

function* incrementAsync() {
  yield delay(800);
  yield put(increment());
}

export default function* counterSaga() {
  yield takeEvery('counter/incrementAsync', incrementAsync);
}
