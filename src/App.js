import './App.css';
import ratpiLogo from './assets/icons/ratpi-logo.svg';
import arrow from './assets/icons/arrow.svg';
import React from 'react';

import {useState, useEffect} from 'react';

//Scripts
import TracePoints from './assets/scripts/stations';
import linePoints from './assets/datasets/line_points.json';

function App() {

  const [startStation, setStart] = useState(null);
  const [endStation, setEnd] = useState(null);

  const handleStationClick = (station) => {
    console.log('Station clicked:', station);
    console.log(startStation)
    console.log(startStation===null);
    if (startStation === null) {
      setStart(station); // Set start station
    } else {
      setEnd(station); // Set end station
    }
  }
  /*
  useEffect(() => {
    document.getElementById('end').value = endStation; // Update input field
    document.getElementById('start').value = startStation; // Update input field
  }
  , [startStation, endStation]); // Log start and end stations when they change
  */
 
  return (
    <div className="App">
      <header className="App-header">
        <img src={ratpiLogo} className="App-logo" alt="RATPi" />
      </header>
      <div id='body'>
        <div id="map-body">
          <TracePoints stations={linePoints} handleStationClick={handleStationClick}/>
        </div>

        <div id="inputs-body">
          <input type="text" className="trip-input" id="start"  />
          <img src={arrow} className="arrow" alt="arrow" />
          <input type="text" className="trip-input" id="end" />
        </div>

      </div>
    </div>
  );
}



export default App;
