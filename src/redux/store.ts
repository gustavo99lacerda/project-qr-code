import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  persistReducer,
  persistStore,
  getStoredState,
  FLUSH,
  PAUSE,
  PERSIST,
  REHYDRATE,
  PURGE,
  REGISTER
} from "redux-persist"
import storage from 'redux-persist/lib/storage';
import forms from './forms';
import iconQrcode from './iconQrcode'

const reducers = combineReducers({
  forms,
  iconQrcode,
})

const persistConfig = {
  key: "project-qr-code",
  storage,
  blacklist: [
    "forms",
    "maps",
    "iconQrcode"
  ]
}

const persistedReducer = persistReducer(persistConfig, reducers)

const store = configureStore({
  reducer: persistedReducer,
  devTools: { trace: true },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: {
      ignoredActions: [FLUSH, PAUSE, PERSIST, REHYDRATE, PURGE, REGISTER]
    }
  })
})

const persistor = persistStore(store)

const persistorInit = () => {
  getStoredState(persistConfig)
}

persistorInit()

export type RootState = ReturnType<typeof reducers>
export { store, persistor }
