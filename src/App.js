import React, { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import NavBar from './components/NavBar';
import UserStats from './components/UserStats';
import TasksFiles from './components/TaskFiles';
import Withdraw from './components/WithDraw';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <BrowserRouter>
      <div className="App">
        <NavBar />
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />

          {/* HOME PAGE: Just shows UserStats (which now has the Hub card inside) */}
          <Route path="/" element={
            <UserStats stats={{ balance: "1,250", level: "GOLD", completed: "42", progress: 75 }} />
          } />

          {/* TASKS PAGE: Shows all individual mission cards */}
          <Route path="/tasks" element={
            <TasksFiles />
          } />

          <Route path="/withdraw" element={<Withdraw />} />
        </Routes>
      </div >
    </BrowserRouter >
  );
}

export default App;