import { configureStore } from '@reduxjs/toolkit';
// en lugar de 'redux-saga':
import createSagaMiddleware from '@redux-saga/core';

import rootReducer from '../slices/rootReducer';
import rootSaga from '../sagas';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
reducer: rootReducer,
middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
