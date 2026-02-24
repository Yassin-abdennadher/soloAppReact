import logo from './logo.svg';
import './App.css';
import LoginPage from './Component/LoginPage/LoginPage';
import HomePage from './Component/HomePage/HomePage';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import { logged } from './Hooks/CustomHooks';
import InscriptionPage from './Component/InscriptionPage/InscriptionPage';
import ProfilePage from './Component/ProfilePage/ProfilePage';

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [currentUser,setCurrentUser]=useState(null);
  return (
    <logged.Provider value={{ isLogged, setIsLogged,currentUser,setCurrentUser}}>
      <BrowserRouter>
        <div className="App">
          {isLogged && (
            <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top bg-transparent">
              <div className="container-fluid">
                <Link className="navbar-brand" href="#">
                  <i className="fa-solid fa-car me-2"></i>
                  ABC Car
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                  <ul className="navbar-nav">
                    <li className="nav-item">
                      <Link className="nav-link" to="/Home">Home</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/Profile">Profile</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          )}
          <Routes>
            <Route path='/' element={<LoginPage />} />
            <Route path='/Login' element={<LoginPage />} />
            <Route path='/Home' element={<HomePage />} />
            <Route path='/Profile' element={<ProfilePage/>} />
            <Route path='/Inscription' element={<InscriptionPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </logged.Provider>
  );
}

export default App;