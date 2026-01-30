'use client';

import L from 'leaflet';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';
import "leaflet/dist/leaflet.css";
// import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
// import markerIcon from 'leaflet/dist/images/marker-icon.png';
// import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { FaMapMarkerAlt } from "react-icons/fa";
import ReactDOMServer from 'react-dom/server';

// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//     iconUrl: markerIcon.src,
//     iconRetinalUrl: markerIcon2x.src,
//     shadowUrl: markerShadow.src
// });
const customIcon = new L.DivIcon({
  html: ReactDOMServer.renderToString(<FaMapMarkerAlt style={{ color: 'red', fontSize: '24px' }} />), // Render the React component as HTML string
  className: '', // remove default class for a clean icon
  iconSize: [30, 42], // Adjust size as needed
  iconAnchor: [15, 42], // Position of the anchor relative to the icition of the anchor relative to the icon
});

interface MapProps {
    center?: number[];
}

const Map: React.FC<MapProps> = ({ center }) => {
    return (
        <MapContainer
            center={center as L.LatLngExpression || [51, -0.09]}
            zoom={center ? 4 : 2}
            scrollWheelZoom={false}
            className='h-[35vh] rounded-lg'
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {center && (
                <Marker position={center as L.LatLngExpression}     icon={customIcon} />
            )}
        </MapContainer>
    );
};

export default Map;
