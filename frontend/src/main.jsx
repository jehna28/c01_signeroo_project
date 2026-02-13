import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Translation from './pages/Translation.jsx';
import { CommonPhraseProvider } from './context/CommonPhraseContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CommonPhraseProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/translation/:phrase" element={<Translation />} />
        </Routes>
      </BrowserRouter>
    </CommonPhraseProvider>
  </StrictMode>,
)
