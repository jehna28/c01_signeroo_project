import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const GOOGLE_CLIENT_ID =
  "835965341568-t95la0fjocjh0116dk9pgknkos56p0bv.apps.googleusercontent.com";
import Translation from './pages/Translation.jsx';
import { CommonPhraseProvider } from './context/CommonPhraseContext.jsx';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <CommonPhraseProvider>
        <BrowserRouter>
          <Routes>
          <Route path="*" element={<App />} />
          <Route path="/translation/:phrase" element={<Translation />} />
        </Routes>
        </BrowserRouter>
      </CommonPhraseProvider>
    </GoogleOAuthProvider>
  </StrictMode>,
);
