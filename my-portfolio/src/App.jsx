import React from 'react';
import { HomePage } from './pages/homePage';
import AboutMe from './pages/aboutMe';
import Projects from './pages/projects';
import Resume from './pages/resume';
import Life from './pages/life'
import './App.css';

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route exact path='/' element={<HomePage />} />
        <Route exact path='/aboutme' element={<AboutMe />} />
        <Route exact path='/projects' element={<Projects />} />
        <Route exact path='/resume' element={<Resume />} />
        <Route exact path='/life' element={<Life />} />
      </Routes>
    </Router>
  )
}

export default App;
