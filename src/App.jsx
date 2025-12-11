import React from 'react'
import Navbar from './Components/Navbar'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Home from './Components/Home';
import Packages from './Components/Packages';
import {StudentPackage} from './Components/StudentPackage';
import {FamilyPackage} from './Components/FamilyPackage';
import {SpecialInterestPackage} from './Components/SpecialPackage';
import Highlights from './Components/Highlights';
import Contact from './Components/Contact';
import Discover from './Components/Discover';

function App() {
  

  return (
    <Router >
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/packages" element={<Packages/>}></Route>
      <Route path="/packages/student" element={<StudentPackage/>}></Route>
      <Route path="/packages/family" element={<FamilyPackage/>}></Route>
      <Route path="/packages/special-interest" element={<SpecialInterestPackage/>}></Route>
      <Route path="/highlights" element={<Highlights/>}></Route>
      <Route path="/contact" element={<Contact/>}></Route>
      <Route path="/discover" element={<Discover/>}></Route>
    </Routes>
    </Router>
  )
}

export default App
