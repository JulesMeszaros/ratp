import React from "react";
import ReactDOM from "react-dom";
import station_icon from '../icons/station.svg';

// Component to render trace points (stations) on a map
function TracePoints({stations}) {

  // State variables to store map dimensions and station coordinates
  const [mapWidth, setMapWidth] = React.useState(0);
  const [mapHeight, setMapHeight] = React.useState(0);
  const [stationsCoordinates, setStationsCoordinates] = React.useState([]);

  // Effect to initialize map dimensions and update them on window resize
  React.useEffect(() => {
    const map = document.getElementById('map');
    if (map) {
      setMapHeight(map.offsetHeight); // Set map height
      setMapWidth(map.offsetWidth);  // Set map width
    }

    // Event listener to handle window resize
    const handleWindowResize = () => {
      const map = document.getElementById('map');
      if (map) {
        setMapHeight(map.offsetHeight); // Update map height
        setMapWidth(map.offsetWidth);  // Update map width
      }
    };

    window.addEventListener('resize', handleWindowResize); // Add resize listener
  }, []);

  // Effect to normalize station coordinates based on map dimensions
  React.useEffect(() => {
    const normalizedStations = stations.map(station => ({
      ...station,
      x: station.x * (mapWidth - 10), // Scale x-coordinate
      y: station.y * (mapHeight - 10) // Scale y-coordinate
    }));
    setStationsCoordinates(normalizedStations); // Update state with normalized coordinates
  }, [mapWidth, mapHeight]); // Re-run when map dimensions change

  // Effect to render station dots on the map
  React.useEffect(() => {
    const map = document.getElementById('map');
    const mapRect = map.getBoundingClientRect(); // Get map's bounding rectangle

    if (map) {
      map.innerHTML = ''; // Clear existing dots

      // Draw new dots for each station
      stationsCoordinates.forEach(station => {
        const dot = document.createElement('div'); // Create a div for the station dot
        dot.classList.add('station-dot'); // Add a class for styling

        const icon = document.createElement('img'); // Create an image element for the station icon
        icon.classList.add('station-icon'); // Add a class for styling
        icon.src = station_icon; // Set the icon source
        icon.alt = 'station'; // Set alt text

        dot.appendChild(icon); // Append the icon to the dot

        if (!map.contains(dot)) {
          map.appendChild(dot); // Append the dot to the map
        }

        // Position the dot on the map
        dot.style.position = 'absolute';
        dot.style.left = `${station.x + mapRect.left}px`;
        dot.style.top = `${station.y + mapRect.top}px`;

        map.appendChild(dot); // Append the dot to the map
      });
    }
  }, [stationsCoordinates]); // Re-run when station coordinates change

  console.log(stations); // Log the stations for debugging
  
  return (
    <div id="map">
      {/* Map container */}
    </div>
  );
}

// Component to render a single station icon (not used in TracePoints)
function Station(){
  return (
    <div>
      <img src={station_icon} alt="station" />
    </div>
  );
}

export default TracePoints; // Export the TracePoints component