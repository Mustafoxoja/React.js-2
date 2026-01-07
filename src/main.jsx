import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home2component from "./home2";
// import About2 from "./about2";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <h1>Bismillah</h1>
    <Home2component />
    {/* <About2 /> */}
  </StrictMode>
);
