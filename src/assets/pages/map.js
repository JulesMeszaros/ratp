import React from 'react';
import {useState} from 'react';
//Scripts
import TracePoints from '../scripts/stations';
//Assets
import arrow from '../icons/arrow.svg';
import linePoints from '../datasets/line_points.json';

export default function Map() {

    //Station pour le calcul de l'itinéraire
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

    return(
        <>
            <div id="map-body">
            <TracePoints stations={linePoints} handleStationClick={handleStationClick}/>
            </div>

            <div id="inputs-body">
            <input type="text" className="trip-input" id="start"  />
            <img src={arrow} className="arrow" alt="arrow" />
            <input type="text" className="trip-input" id="end" />
            </div>
        </>
    )
}