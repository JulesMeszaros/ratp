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
      x: (station.Xt) * (mapWidth - 10), // Invert and scale x-coordinate
      y: (1 - station.Yt) * (mapHeight - 10) // Invert and scale y-coordinate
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

        // Create an info bubble for the station
        const infoBubble = InfoBubble({text: station.nom_iv});

        dot.appendChild(infoBubble); // Append the info bubble to the dot

        // Show the info bubble on hover
        dot.addEventListener('mouseenter', () => {
          infoBubble.style.visibility = 'visible';
        });

        // Hide the info bubble when not hovering
        dot.addEventListener('mouseleave', () => {
          infoBubble.style.visibility = 'hidden';
        });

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

function InfoBubble({text}){
  const infoBubble = document.createElement('div');
  infoBubble.classList.add('info-bubble'); // Add a class for styling
  infoBubble.textContent = text; // Set the station name as the content
  infoBubble.style.position = 'absolute';
  infoBubble.style.visibility = 'hidden'; // Initially hidden
  infoBubble.style.backgroundColor = '#3507FF';
  infoBubble.style.color = '#FFFFFF';
  infoBubble.style.fontWeight = 'bold';
  infoBubble.style.padding = '5px 10px 5px 10px'
  infoBubble.style.fontSize = '17px';
  infoBubble.style.transform = 'translate(0%, -110%)'; // Position above the dot
  infoBubble.style.transformOrigin = '0% 100%'; // Set the lower left corner as the center of rotation
  infoBubble.style.transform += ' rotate(-45deg)'; // Add rotation to the transform property
  infoBubble.style.zIndex = '1000'; // Ensure it appears above other elements
  infoBubble.style.whiteSpace = 'nowrap'; // Prevent line breaks
  return infoBubble
}

export default TracePoints; // Export the TracePoints component