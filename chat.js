const data = {
  lat: 19.07,
  lon: 72.87,
  weather: "Cloudy",
  temp: 30,
  wind: 35,
  risk: "Medium",
  status: "LIVE"
};

/* ================= SMART RESPONSE FUNCTIONS ================= */

function getLocation() {
  return `📍 Your ship is currently near Mumbai in the Arabian Sea.\nCoordinates: ${data.lat}°N, ${data.lon}°E`;
}

function getWeather() {
  return `🌦️ Current weather is ${data.weather} with a temperature of ${data.temp}°C.\n💨 Wind speed is ${data.wind} knots.`;
}

function getWind() {
  return data.wind > 40
    ? `💨 Wind is strong (${data.wind} knots).\n⚠️ High caution required.`
    : `💨 Wind is moderate (${data.wind} knots).\n✅ Navigation is stable.`;
}

function getRisk() {
  let emoji = "🟢";
  if (data.risk === "Medium") emoji = "🟡";
  if (data.risk === "High") emoji = "🔴";

  return `${emoji} Risk Level: ${data.risk}\n📊 Based on weather and wind conditions.`;
}

function getStatus() {
  return data.status === "LIVE"
    ? `🟢 LIVE — Ship is actively transmitting AIS signal.`
    : `🔴 LOST — No signal received recently.`;
}

function getTemp() {
  return `🌡️ Temperature is ${data.temp}°C with ${data.weather} conditions.`;
}

function getDelay() {
  if (data.wind > 40) {
    return `⏱️ Estimated Delay: ~3 hours\n🌬️ Strong wind (${data.wind} knots) slowing vessel speed.`;
  }
  return `⏱️ No major delay expected.\n🚢 Conditions are stable.`;
}

function getReport() {
  return `📋 FULL REPORT:\n\n📍 Location: Near Mumbai\n🌦️ Weather: ${data.weather}\n🌡️ Temp: ${data.temp}°C\n💨 Wind: ${data.wind} knots\n⚠️ Risk: ${data.risk}\n🛰️ Status: ${data.status}`;
}

function getSummary() {
  return `📊 Ship Summary:\n\n📍 Near Mumbai\n🌦️ ${data.weather} weather\n💨 Wind: ${data.wind} knots\n⚠️ Risk: ${data.risk}\n⏱️ Delay: ${data.wind > 40 ? "Possible" : "Unlikely"}`;
}

/* ================= RESPONSE MAP ================= */

const actions = {
  location: getLocation,
  weather: getWeather,
  wind: getWind,
  risk: getRisk,
  status: getStatus,
  temp: getTemp,
  delay: getDelay,
  report: getReport,
  summary: getSummary
};

const fallback = "🤖 Try asking about location, weather, risk, delay, or use quick buttons below.";

/* ================= CHAT FUNCTIONS ================= */

function addMessage(text, sender) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.classList.add('msg', sender);
  div.innerText = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

/* 🔥 Typing Effect */
function botReply(text) {
  const messages = document.getElementById('chatMessages');

  const typing = document.createElement('div');
  typing.classList.add('msg', 'bot');
  typing.innerText = "⏳ Analyzing...";
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  setTimeout(() => {
    typing.remove();
    addMessage(text, 'bot');
  }, 700);
}

/* ================= QUICK BUTTON ================= */

function handleQuick(key) {
  const labelMap = {
    location: "📍 Location",
    weather: "🌦️ Weather",
    wind: "💨 Wind",
    risk: "⚠️ Risk",
    status: "🛰️ Status",
    temp: "🌡️ Temperature",
    delay: "⏱️ Delay",
    report: "📋 Full Report",
    summary: "📊 Summary"
  };

  addMessage(labelMap[key], 'user');
  botReply(actions[key]());
  updateTime();
}

/* ================= TEXT INPUT ================= */

function sendMessage() {
  const input = document.getElementById('userInput');
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  input.value = '';

  const lower = text.toLowerCase();

  const matchedKey = Object.keys(actions).find(key =>
    lower.includes(key)
  );

  botReply(matchedKey ? actions[matchedKey]() : fallback);
  updateTime();
}

/* ================= LAST UPDATED ================= */

function updateTime() {
  const el = document.getElementById('lastUpdated');
  const now = new Date();
  el.innerText = `🕒 Last updated: ${now.toLocaleTimeString()}`;
}
