import React from 'react';
import { BrowserRouter, Routes as RoutesWrapper, Route } from 'react-router-dom'

import Landing from './pages/Landing';
import TeacherList from './pages/Landing/TeacherList';
import TeacherForm from './pages/Landing/TeacherForm';

function Routes() {
  return (
    <BrowserRouter>
      <RoutesWrapper>
        <Route path="/" element={<Landing/>} />
        <Route path="/study" element={<TeacherList/>} />
        <Route path="/give-classes" element={<TeacherForm />} />
      </RoutesWrapper>
    </BrowserRouter>
  );
}

export default Routes;