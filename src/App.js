import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import GamesPage from './pages/GamesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/games" element={<GamesPage />} />
        {/* The home page and any unknown address lead to the games list */}
        <Route path="*" element={<Navigate to="/games" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
