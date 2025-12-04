import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CreateNewTask from './components/CreateNewTask';

function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display">
      <Header />
      <Routes>
        <Route path="/" element={<CreateNewTask />} />
        <Route path="/create-task" element={<CreateNewTask />} />
      </Routes>
    </div>
  );
}

export default App;
