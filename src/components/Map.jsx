import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

const Map = () => {
  const position = [51.505, -0.09];
  const Markers = [
    {
      geocode: [51.505, -0.1278],
      popUp: "London - UK",
    },
    {
      geocode: [51.4875, -0.1687],
      popUp: "Chelsea, London",
    },
    {
      geocode: [51.5155, -0.0922],
      popUp: "City of London",
    },
  ];
  const createCustomClusterIcon = (cluster) => {
    return L.divIcon({
      html: `<div class="cluster-icon">${cluster.getChildCount()}</div>`,
      className: "custom-marker-cluster",
      iconSize: L.point(40, 40),
    });
  };

  return (
    <div>
      <MapContainer
        className="h-screen"
        center={position}
        zoom={13}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MarkerClusterGroup iconCreateFunction={createCustomClusterIcon}>
          {Markers.map((marker) => (
            <Marker position={marker.geocode}>
              <Popup>{marker.popUp}</Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
};

export default Map;
