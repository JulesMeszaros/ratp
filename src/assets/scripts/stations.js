import React from "react";
import ReactDOM from "react-dom";
import station_icon from '../icons/station.svg';

// Dynamically import all PNG images from the ../icons/ratp/lines_indices directory
const lineIcons = {};
const importAll = (requireContext) => {
  requireContext.keys().forEach((key) => {
    const fileName = key.replace('./', '').replace('.png', '');
    lineIcons[fileName] = requireContext(key);
  });
};
importAll(require.context('../icons/ratp/lines_indices', false, /\.png$/));

// Dynamically import all PNG images from the ../icons/ratp directory


// Component to render trace points (stations) on a map
function TracePoints({stations, handleStationClick}) {
  //Correspondance entre les noms des images et les noms des lignes dans le JSON
  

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
    const handleWindowResize = () =>{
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
        const infoBubble = InfoBubble({text: station.nom_iv, lines: station.indice_lig}); // Create an info bubble

        dot.appendChild(infoBubble); // Append the info bubble to the dot

        // Show the info bubble on hover
        icon.addEventListener('mouseenter', () => {
          infoBubble.style.visibility = 'visible';
        });

        // Hide the info bubble when not hovering
        icon.addEventListener('mouseleave', () => {
          infoBubble.style.visibility = 'hidden';
        });

        //Clickevent
        icon.addEventListener('click', () => {
          handleStationClick(station.indice_lig); // Log station name on click
        });

        map.appendChild(dot); // Append the dot to the map
      });
    }
  }, [stationsCoordinates]); // Re-run when station coordinates change
  
  return (
    <div id="map-container"> 
      <div id="map">
        
      </div>
    </div>
  );
}

function InfoBubble({text, lines}){

  const lineIconsNames = {
    '1': '1',
    '2': '2',
    '3': '3',
    '3b': '3bis',
    '4': '4',
    '5': '5',
    '6': '6',
    '7': '7',
    '7b': '7bis',
    '8': '8',
    '9': '9',
    '10': '10',
    '11': '11',
    '12': '12',
    '13': '13',
    '14': '14',
  }

  //Wrapper for the info bubble
  const infoBubbleWrapper = document.createElement('div')
  infoBubbleWrapper.classList.add('info-bubble-wrapper'); // Add a class for styling
  infoBubbleWrapper.style.position = 'absolute';

  infoBubbleWrapper.style.visibility = 'hidden'; // Initially hidden
  infoBubbleWrapper.style.transform = 'translate(0%, -110%)'; // Position above the dot
  infoBubbleWrapper.style.transform += 'rotate(-37deg)'; // Add rotation to the transform property
  infoBubbleWrapper.style.transformOrigin = '0% 100%'; // Set the lower left corner as the center of rotation
  
  //Infobubble text
  const infoBubble = document.createElement('div');
  infoBubble.classList.add('info-bubble'); // Add a class for styling
  infoBubble.textContent = text; // Set the station name as the content
  
  //Correspondances
  const correspondances = document.createElement('div');
  correspondances.classList.add('info-bubble-correspondances'); // Add a class for styling
  
  //Get the lines of the station
  lines.forEach(line => {
    const lineIcon = document.createElement('img');
    lineIcon.classList.add('correspondance-icon'); // Add a class for styling
    lineIcon.src = lineIcons["metro_"+lineIconsNames[line]+'_couleur_RVB']; // Dynamically set the source based on the line
    lineIcon.alt = `icone`; // Set alt text
    correspondances.appendChild(lineIcon); // Append the line icon to correspondances
  });

  infoBubbleWrapper.appendChild(infoBubble); 
  infoBubbleWrapper.appendChild(correspondances);
  return infoBubbleWrapper
}

export default TracePoints; // Export the TracePoints component