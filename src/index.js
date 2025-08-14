import { ThemeProvider } from "@material-ui/styles";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Theme from "./theme";
import "./index.css";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import store from "./store/store";

const root = ReactDOM.createRoot(document.getElementById("root"));
const theme = Theme;
let persistantStore = persistStore(store);
root.render(
  /* <React.StrictMode> */
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistantStore}>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
    </PersistGate>
  </Provider>
  /* </React.StrictMode> */
);
