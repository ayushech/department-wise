import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddAchievement from './pages/AddAchievement';
import EditAchievement from './pages/EditAchievement';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddAchievement />} />
          <Route path="/edit/:id" element={<EditAchievement />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
