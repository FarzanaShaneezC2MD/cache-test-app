import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { APP_VERSION } from "./version";

const STORAGE_KEY = "app_version";

// helper: clear all frontend cookies
const clearAllCookies = () => {
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();

    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  });
};

const storedVersion = localStorage.getItem(STORAGE_KEY);

if (storedVersion !== APP_VERSION) {
  console.log("New deployment detected. Clearing storage...");

  // clear storage
  localStorage.clear();
  sessionStorage.clear();

  // set new version
  localStorage.setItem(STORAGE_KEY, APP_VERSION);

  // clear cookies (frontend-only cookies)
  clearAllCookies();

  // optional reload
  window.location.reload();
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);