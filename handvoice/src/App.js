import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import LoginSignup from './Components/handvoice/loginSignup';
import Home from './Components/handvoice/Home';
import VideoStreaming from "./Components/handvoice/VideoStreaming";

import PresentationPage from './Components/handvoice/PresentationPage';

function App() {
  return (
    <BrowserRouter>  {/* 👈 This wraps EVERYTHING */}
      <Routes>
        <Route path="/" element={<PresentationPage />} />
        <Route path="/gloves" element={<Home />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/video" element={<VideoStreaming />} />
        
      </Routes>
    </BrowserRouter>

  );
}

export default App;
