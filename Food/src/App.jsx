import React from "react";
import {
  BrowserRouter as Router, 
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import Home from "./Pages/Home";
import Settings from "./Pages/Settings";
import Recipes from "./Pages/Recipes";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
      <Footer /> 
    </Router>
  );
}

export default App;
