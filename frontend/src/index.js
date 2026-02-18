import React from "react";
import ReactDOM from "react-dom/client";
import "antd/dist/reset.css"; // Ensure Ant Design CSS is imported
import "./index.css";
import App from "./App";
import { Provider } from "react-redux"; // <--- Import Provider
import store from "./redux/store";      // <--- Import Store

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </Provider>
);