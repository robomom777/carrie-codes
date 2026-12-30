
function normalizeUnits(manifest) {
  let newObj = { ...manifest };

  if (manifest.unit === "lb") {
    newObj.weight = manifest.weight * 0.45;
  }

  newObj.unit = "kg";

  return newObj;
}


function validateManifest(manifest) {
  let newObj = {};

  let containerId = manifest.containerId;
  let destination = manifest.destination;
  let weight = manifest.weight;
  let unit = manifest.unit;
  let hazmat = manifest.hazmat;

  if (!Object.hasOwn(manifest, "containerId")) {
    newObj.containerId = "Missing";
  } else if (
    typeof containerId !== "number" ||
    containerId <= 0 ||
    !Number.isInteger(containerId)
  ) {
    newObj.containerId = "Invalid";
  }

  if (!Object.hasOwn(manifest, "destination")) {
    newObj.destination = "Missing";
  } else if (
    typeof destination !== "string" ||
    destination.trim().length === 0
  ) {
    newObj.destination = "Invalid";
  }

  if (!Object.hasOwn(manifest, "weight")) {
    newObj.weight = "Missing";
  } else if (
    typeof weight !== "number" ||
    weight <= 0 ||
    !Number.isFinite(weight)
  ) {
    newObj.weight = "Invalid";
  }

  if (!Object.hasOwn(manifest, "unit")) {
    newObj.unit = "Missing";
  } else if (unit !== "lb" && unit !== "kg") {
    newObj.unit = "Invalid";
  }

  if (!Object.hasOwn(manifest, "hazmat")) {
    newObj.hazmat = "Missing";
  } else if (typeof hazmat !== "boolean") {
    newObj.hazmat = "Invalid";
  }

  return newObj;
}


function processManifest(manifest) {
  let validation = validateManifest(manifest);

  if (Object.keys(validation).length === 0) {
    let objWeight = normalizeUnits(manifest);

    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${objWeight.weight} kg`);

  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(validation);
  }
}
