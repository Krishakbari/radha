import React from 'react';
import './index.css';
import { Route, Routes} from "react-router-dom";
import Home from './pages/Home';


const App = () => {

  return (
    <div className="flex flex-col min-h-screen">
      
      <main className="flex-grow">
        <Routes>
          <Route path='/' element={<Home />} />

        </Routes>
      </main>

    </div>
  );
};

export default App;
