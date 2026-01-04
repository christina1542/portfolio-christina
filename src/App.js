import logo from './logo.svg';
 import BookingForm from './ReactAssignment/BookingForm';
import RecipeBook from './RecipeBook';
import MovieSearch from './MovieSearch';
// import UserRegistration from './ReactAssignment/UserRegistration';
// import Stopwatch from './ReactAssignment/Trial';
// import BookList from './BookList';
// import BookList2 from './BookList2';
// import BookList3 from './BookList3';
// import UseStateData from './UseState/UseStateData';
// import { UseStateData1 } from './UseState/UseStateData1';
// import UseStateData2 from './UseState/UseStateData2';
// import UseStateArrayofObject from './UseStateArrayofObject';
// import { UseEffectData } from './UseEffect/UseEffectData';
// import UseEffectGitHubData from './UseEffect/UseEffectGitHubData';
// import ControlInputForm from './Forms/ControlInputForm';
// import MultiInputForm from './Forms/MultiInputForm';
// import UseREFDemo from './UseREFHook/UseREFDemo';
// import PropDrillingDemo from './PropDrilling/PropDrillingDemo';
// import UseContextDemo from './PropDrilling/UseContextDemo';
// import ReducerCounter from './Reducer/ReducerCounter';
// import { BrowserRouter } from 'react-router-dom';
// import { Routes } from 'react-router-dom';
// import { Route } from 'react-router-dom';
// import Main from './Routing/Main'
// import Home from './Routing/Home';
// import About from './Routing/About';
// import Products from './Routing/Products';
// import { SingleProduct } from './Routing/SingleProduct';
// import AllProduct from './ShopingCart/AllProduct';
// import { useState } from 'react';
// import Cart from './ShopingCart/Cart';
// import Hero from './Hero';
// import ErrorBoundary from './ErrorBoundary';
// import Question1 from './ReactAssignment/Question1';
// import Blog from './ReactAssignment/Blog';
// import TaskList from './ReactAssignment/TaskList';
// import PersonDetails from './ReactAssignment/PersonDetails';
// import LoginStatus from './LoginStatus';
// import AllUsersComponent from './ReactAssignment/AllUserComponent';
// import Stopwatch from './ReactAssignment/Stopwatch';
// import Greeting from './ReactAssignment/Greeting';
// import ContactCard from './ReactAssignment/ContactCard';
// import { contacts } from './ReactAssignment/contacts';
// import Weather from './ReactAssignment/Weather';
// import { BrowserRouter, Routes, Route,  } from "react-router-dom";
// import Home from './ReactAssignment/ReactApp/Home';
// import About from './ReactAssignment/ReactApp/About';
// import Products from './ReactAssignment/ReactApp/Products';
// import NotFound from './ReactAssignment/ReactApp/NotFound';
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// import Home from './ReactAssignment/pages/Home';
// import About from './ReactAssignment/pages/About';
// import Services from './ReactAssignment/pages/Services';
// import Contact from './ReactAssignment/pages/Contact';

// import { BrowserRouter, Routes, Route } from "react-router-dom";


//  import React, { useState } from "react";
//  import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
//   import Home from './ReactAssignment/pagee/Home';
//   import Login from './ReactAssignment/pagee/Login';
//  import Dashboard from './ReactAssignment/pagee/Dashboard';
// import ThemeSwitcher from './ThemeSwitcher';
// import React, { useContext } from "react";
// import { ThemeContext } from './ThemeContext';
// import "./App.css";
// import AddToCartButton from "./AddToCartButton";
// import CartSummary from "./CartSummary";
import "./App.css";
import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Hero from './components/Hero';
 import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';


function App() {


  return (

     <>
      <Navbar />
      <About />
      <Hero/>
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
    
 );
 }

export default App;
