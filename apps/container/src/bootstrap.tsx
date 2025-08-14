import React from "react";
import { createRoot } from "react-dom/client"; // React 18+ uses createRoot
import App from "./app/app";

const rootElement = document.querySelector("#root");

if (rootElement) {
    const root = createRoot(rootElement); // Initialize the root
    root.render(<App />);
}