import './App.css';
import ratpiLogo from './assets/icons/ratpi-logo.svg';
import arrow from './assets/icons/arrow.svg';
import React from 'react';
//Scripts
import TracePoints from './assets/scripts/stations';
import linePoints from './assets/datasets/line_points.json';
var stations = []
    for (let i = 0; i < 350; i++) {
        stations.push({
            name: Math.random().toString(36).substring(2, 8), // Random string of 6 characters
            x: Math.random(), // Random float between 0 and 1
            y: Math.random()  // Random float between 0 and 1
        });
    }

function App() {

  return (
    <div className="App">
      <header className="App-header">
        <img src={ratpiLogo} className="App-logo" alt="RATPi" />
      </header>
      <div id='body'>
        <div id="map-body">
          <TracePoints stations={linePoints}/>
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
