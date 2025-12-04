import React, { useState } from 'react';
import Layout from './components/Layout';
import Board from './components/Board';
import ListView from './components/ListView';

function App() {
  const [currentView, setCurrentView] = useState('list');

  return (
    <Layout>
      {currentView === 'board' ? (
        <Board onToggleView={() => setCurrentView('list')} />
      ) : (
        <ListView onToggleView={() => setCurrentView('board')} />
      )}
    </Layout>
  );
}

export default App;
