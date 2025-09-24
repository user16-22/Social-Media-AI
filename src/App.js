import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Generate from "./pages/Generate";
import Drafts from "./pages/Drafts";
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/generate" />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/drafts" element={<Drafts />} />
      </Routes>
    </Router>
  );
}

export default App;
