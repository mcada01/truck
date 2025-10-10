import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface LoaderState {
  loading: false,
}

const initialState: LoaderState = {
  loading: false
};

const loaderSlice = createSlice({
  name: 'loader',
  initialState,
  reducers: {
    setLoading: (state, {payload}: PayloadAction<any>) => {
      state.loading = payload;
    }
  }
});


export const {setLoading} = loaderSlice.actions;
export default loaderSlice.reducer;
