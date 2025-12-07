// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import { EventsProvider } from "./context/EventsContext.jsx";
import { ColorModeProvider } from "./theme/ColorModeProvider.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ColorModeProvider>
      <BrowserRouter>
        <EventsProvider>
          <App />
        </EventsProvider>
      </BrowserRouter>
    </ColorModeProvider>
  </React.StrictMode>
);
