/* eslint-disable */
const mapElement = document.getElementById('map');
const locations = JSON.parse(mapElement.dataset.locations);
const mapboxToken = mapElement.dataset.mapboxToken;
const mapboxStyle = mapElement.dataset.mapboxStyle;

const map = new mapboxgl.Map({
  accessToken: mapboxToken,
  container: 'map',
  style: `mapbox://styles/andyfeetenby/${mapboxStyle}`,
  scrollZoom: false,
  /* center: ['-118.2774646', '34.1091757'],
  zoom: 10,
  interactive: false, */
});

const bounds = new mapboxgl.LngLatBounds();

locations.forEach((loc) => {
  // add marker
  const el = document.createElement('div');
  el.className = 'marker';

  new mapboxgl.Marker({
    element: el,
    anchor: 'bottom',
  })
    .setLngLat(loc.coordinates)
    .addTo(map);

  // add popup
  new mapboxgl.Popup({
    offset: 30,
  })
    .setLngLat(loc.coordinates)
    .setHTML(`<p>Day ${loc.day}: ${loc.description}</p>`)
    .addTo(map);

  // extend map bounds to include current location
  bounds.extend(loc.coordinates);
});

map.fitBounds(bounds, {
  padding: {
    top: 200,
    bottom: 100,
    left: 50,
    right: 50,
  },
});
