
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

export default function App() {
  
  return (
    <Router>
  
      <Routes>
        <Route path="/" element={<h1>Welcome to IP Tracker</h1>} />
        <Route
          path="/ip"
          element={}
          
        />
      </Routes>
    </Router>
  );
}
