// /where script.js

function pad2(n) {
  return (n < 10 ? '0' : '') + n;
}

function utcParts(date) {
  return {
    y: date.getUTCFullYear(),
    m: pad2(date.getUTCMonth() + 1),
    d: pad2(date.getUTCDate()),
    h: pad2(date.getUTCHours())
  };
}

// NOHRSC 24-hour snowfall analysis is published at 00Z and 12Z.
function setSnowfall() {
  var img = document.querySelector('#snowfall-img');
  if (!img) return;

  var now = new Date();
  var hour = now.getUTCHours() >= 12 ? 12 : 0;
  var cycle = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), hour));
  var attempts = 0;

  function load() {
    var t = utcParts(cycle);
    img.src = 'https://www.nohrsc.noaa.gov/snowfall/data/' + t.y + t.m + '/sfav2_CONUS_24h_' + t.y + t.m + t.d + t.h + '.png';
  }

  img.onerror = function() {
    attempts += 1;
    if (attempts > 6) return;
    cycle = new Date(cycle.getTime() - 12 * 60 * 60 * 1000);
    load();
  };

  load();
}

setSnowfall();
