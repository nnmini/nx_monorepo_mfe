import React from "react";
import { createRoot } from "react-dom/client"; // Import createRoot from react-dom/client
import App from "./app/app";

// Mount function to start up the app
const mount = (el: HTMLElement | null): void => {
  if (el) {
    const root = createRoot(el); // Use createRoot instead of ReactDOM.render
    root.render(<App />);
  }
};

// If we are in development and in isolation
console.log("process.env.NODE_ENV ----", process.env.NODE_ENV);
if (process.env.NODE_ENV === "development") {
  const devRoot = document.querySelector("#_marketing-dev-root");
  if (devRoot) {
    mount(devRoot); // Mount only if the root element exists
  }
}

export { mount };