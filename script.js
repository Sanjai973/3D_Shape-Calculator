// Cube
function calcCube() {
  let side = parseFloat(document.getElementById("cubeSide").value);
  if (side > 0) {
    let volume = Math.pow(side, 3);
    let surface = 6 * Math.pow(side, 2);
    document.getElementById("resultCube").innerHTML = `Volume: ${volume.toFixed(
      2
    )}, Surface Area: ${surface.toFixed(2)}`;
  } else {
    alert("Enter positive number for side");
  }
}

// Cylinder
function calcCylinder() {
  let r = parseFloat(document.getElementById("cylRadius").value);
  let h = parseFloat(document.getElementById("cylHeight").value);
  if (r > 0 && h > 0) {
    let volume = Math.PI * r * r * h;
    let surface = 2 * Math.PI * r * (r + h);
    document.getElementById(
      "resultCylinder"
    ).innerHTML = `Volume: ${volume.toFixed(
      2
    )}, Surface Area: ${surface.toFixed(2)}`;
  } else {
    alert("Enter positive numbers for radius and height");
  }
}

// Cuboid
function calcCuboid() {
  let l = parseFloat(document.getElementById("cuboidLength").value);
  let w = parseFloat(document.getElementById("cuboidWidth").value);
  let h = parseFloat(document.getElementById("cuboidHeight").value);
  if (l > 0 && w > 0 && h > 0) {
    let volume = l * w * h;
    let surface = 2 * (l * w + w * h + h * l);
    document.getElementById(
      "resultCuboid"
    ).innerHTML = `Volume: ${volume.toFixed(
      2
    )}, Surface Area: ${surface.toFixed(2)}`;
  } else {
    alert("Enter positive numbers for length, width, and height");
  }
}

// Cone
function calcCone() {
  let r = parseFloat(document.getElementById("coneRadius").value);
  let h = parseFloat(document.getElementById("coneHeight").value);
  if (r > 0 && h > 0) {
    let volume = (1 / 3) * Math.PI * r * r * h;
    let slant = Math.sqrt(r * r + h * h);
    let surface = Math.PI * r * (r + slant);
    document.getElementById("resultCone").innerHTML = `Volume: ${volume.toFixed(
      2
    )}, Surface Area: ${surface.toFixed(2)}`;
  } else {
    alert("Enter positive numbers for radius and height");
  }
}
