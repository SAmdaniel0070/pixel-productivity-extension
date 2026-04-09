const canvas = document.getElementById("clockCanvas");
const ctx = canvas.getContext("2d");

const digitalClock = document.getElementById("digitalClock");
const dateEl = document.getElementById("date");

const notes = document.getElementById("notes");
const goal = document.getElementById("goal");

// 🔹 PIXEL SETTINGS
const pixelSize = 6;                     // size of each pixel block
const gridSize = canvas.width / pixelSize;
const center = gridSize / 2;

// 🔹 DRAW SINGLE PIXEL
function drawPixel(x, y) {
  ctx.fillStyle = "#22c55e";
  ctx.fillRect(
    Math.floor(x * pixelSize),
    Math.floor(y * pixelSize),
    pixelSize,
    pixelSize
  );
}

// 🔹 DRAW CLOCK BORDER (PIXEL CIRCLE)
function drawCircle(radius) {
  for (let angle = 0; angle < 360; angle += 8) {
    let rad = angle * Math.PI / 180;

    let x = center + radius * Math.cos(rad);
    let y = center + radius * Math.sin(rad);

    drawPixel(x, y);
  }
}

// 🔹 DRAW CLOCK HAND
function drawHand(angle, length) {
  for (let i = 0; i < length; i++) {
    let x = center + i * Math.cos(angle);
    let y = center + i * Math.sin(angle);

    drawPixel(x, y);
  }
}

// 🔹 MAIN CLOCK FUNCTION
function drawClock() {
  // Clear background
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const now = new Date();

  let sec = now.getSeconds();
  let min = now.getMinutes();
  let hr = now.getHours();

  // Convert to angles
  let secAngle = (sec * Math.PI / 30) - Math.PI / 2;
  let minAngle = (min * Math.PI / 30) - Math.PI / 2;
  let hrAngle = ((hr % 12) * Math.PI / 6) - Math.PI / 2;

  // Draw clock
  drawCircle(8);

  drawHand(hrAngle, 4);
  drawHand(minAngle, 6);
  drawHand(secAngle, 7);

  // Digital time
  digitalClock.textContent = now.toLocaleTimeString();
  dateEl.textContent = now.toDateString();
}

// 🔹 UPDATE EVERY SECOND
setInterval(drawClock, 1000);

// 🔹 SAVE DATA
document.getElementById("saveBtn").onclick = () => {
  chrome.storage.local.set({
    notes: notes.value,
    goal: goal.value
  });
};

// 🔹 LOAD DATA
chrome.storage.local.get(["notes", "goal"], (data) => {
  if (data.notes) notes.value = data.notes;
  if (data.goal) goal.value = data.goal;
});

// 🔹 INITIAL STATE
digitalClock.style.display = "none";
drawClock();