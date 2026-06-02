import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import React from 'react'
import { BrowserRouter, Routes, Route, HashRouter } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Nav from './components/Nav';
import Footer from './components/Footer';
import About from './components/About';
import Login from './components/Login';
import Signup from './components/Signup';
import Product from './components/Product';
import Home from './components/Home';
import Layout from './components/Layout';


function App () {

useEffect(() => {
  AOS.init({
    duration: 1000,
    once: false,
  })
}, [] );

  return (

<HashRouter>
  
  <Routes>
    <Route element={< Layout />}>
    <Route path='/' element={< Home />} />
    <Route path='/product' element={< Product />} />
    <Route path='/about' element={< About />} />
    </Route>
    <Route path='/login' element={< Login />} />
    <Route path='/signup' element={< Signup />} />
  </Routes>
 
</HashRouter>

  )
}

export default App;