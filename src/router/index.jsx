// this is for load all routes 
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import routes from '@/data/routes';
import { Layout } from '@/layout';


const RouterManager = () => {
  return (
    <Router>
      <Routes>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={<Layout child={<route.component />} />}
          />
        ))}
      </Routes>
    </Router>
  );
}


export default RouterManager;
