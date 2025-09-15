import './App.css';
import ratpiLogo from './assets/icons/ratpi-logo.svg';
import React from 'react';

import {useState} from 'react';

//Scripts
import Map from './assets/pages/map';
import Itineraire from './assets/pages/itineraire';

function App() {

  //Page Active
  const [activePage, setActivePage] = useState('map');
  //Valeurs possible: map, itineraire, infos

  return (
    <div className="App">
      <header className="App-header">
        <img src={ratpiLogo} className="App-logo" alt="RATPi" />
      </header>
      <div id='body'>
        <Itineraire />
      </div>
    </div>
  );
}



export default App;
