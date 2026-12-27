import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { rootReducer, type AppStore } from "./store";

const persistConfig = {
  key: "pha-storefront",
  storage,
  // checkout stays out: a same-session cache, never the source of truth.
  whitelist: ["cart"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

function buildBrowserStore() {
  const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
  }) as unknown as AppStore;
  return { store, persistor: null as ReturnType<typeof persistStore> | null };
}

let browserStore: ReturnType<typeof buildBrowserStore> | undefined;

// NOTE: no PersistGate; hiding SSR'd markup would break hydration.
export function getBrowserStore() {
  if (!browserStore) browserStore = buildBrowserStore();
  return browserStore;
}

// From an effect only: rehydrating mid-hydration throws React error #418.
export function startPersisting() {
  const { store } = getBrowserStore();
  if (!browserStore!.persistor) {
    browserStore!.persistor = persistStore(store);
  }
  return browserStore!.persistor;
}
