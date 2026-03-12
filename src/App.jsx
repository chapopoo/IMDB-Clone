import './App.css'
import "tailwindcss";
import { Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './components/Home';
import WatchList from './components/Watchlist';

function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route 
          path='/' element={<Home />} 
        />
        <Route 
          path='/watchlist' element={<WatchList/>} 
        />
      </Routes>
    </>
    
  )
}

export default App
