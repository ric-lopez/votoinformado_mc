import { configureStore } from '@reduxjs/toolkit';
//import cuestionariosReducer from './reducers/cuestionariosReducer';
import appReducer from './reducers/appReducer';

export default configureStore({
  reducer: {
   // cuestionarios: cuestionariosReducer,
    appData: appReducer
  },
});