import React from 'react'
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from './component/Home';
import Analizer from './pages/Analizer';
import About from './component/About';
import Contact from './component/Contect';
import Login from './component/Login';
import Signup from './component/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Optimize from './pages/Optimize';
import SpaceComplexity from './pages/SpaceComplexity';
import Graph from './pages/Graph';
import Algo from './pages/Algo';
import Payment from './component/Payment';
import Ai  from  './component/Ai';
import Editor from './component/Editor';

const App = () => {
  return (
    <div>
       <ToastContainer />
      <Routes>
        <Route  path='/'   element={<Home />} />
        <Route  path='/analyzer'   element={<Analizer />} />
        <Route  path='/about'   element={<About />} />
        <Route  path='/contact'   element={<Contact />} />
        <Route  path='/login'   element={<Login />} />
        <Route  path='/signup'   element={<Signup />} />
        <Route  path='/dashboard'   element={<Dashboard />} />
        <Route  path='/profile'   element={<Profile />} />
        <Route  path='/optimize'   element={<Optimize />} />
        <Route  path='/spaceComplexity'   element={<SpaceComplexity />} />
        <Route  path='/graph'   element={<Graph />} />
        <Route  path='/algo'   element={<Algo />} />
        <Route  path='/payment'   element={<Payment />} />
        <Route  path='/ai'   element={<Ai />} />
        <Route  path='/editor'   element={<Editor />} />


      </Routes>
    </div>
  )
}

export default App