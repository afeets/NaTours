/* eslint-disable */
import '@babel/polyfill';
import { displayMap } from './mapbox';
import { login, logout } from './login';

// DOM Elements
const mapElement = document.getElementById('map');
const loginForm = document.querySelector('.form');
const logoutBtn = document.querySelector('.nav__el--logout');

// Delegation
if (mapElement) {
  const locations = JSON.parse(mapElement.dataset.locations);
  const mapboxToken = mapElement.dataset.mapboxToken;
  const mapboxStyle = mapElement.dataset.mapboxStyle;
  displayMap(locations, mapboxToken, mapboxStyle);
}

if (loginForm) {
  document.querySelector('.form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    login(email, password);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', logout);
}
