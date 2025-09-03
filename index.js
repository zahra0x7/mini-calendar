const monthNameEl = document.getElementById('month-name');

const weekDayEl = document.getElementById('week-day');

const weekDateEl = document.getElementById('week-date');

const yearEl = document.getElementById('year');

const date = new Date();
const month = date.getMonth();

monthNameEl.innerHTML = date.toLocaleString('en', {month:'long'});

weekDayEl.innerHTML = date.toLocaleString('en', {weekday: 'long'});

weekDateEl.innerHTML = date.getDate();

yearEl.innerHTML = date.getFullYear();