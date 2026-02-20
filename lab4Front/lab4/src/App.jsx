import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

import AuthPage from './components/AuthPage';
import GraphPage from './components/GraphPage';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Router>
      <ToastContainer position="top-center" autoClose={3000} />
      
      <Routes>
      
        <Route path="/login" element={<AuthPage />} />
        
        <Route 
          path="/graph" 
          element={
            <PrivateRoute>
              <GraphPage />
            </PrivateRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;