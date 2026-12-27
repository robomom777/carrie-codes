let lunches = [];

function addLunchToEnd(lunches, str) {
  let newArr = lunches.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return lunches;
}
console.log(addLunchToEnd(lunches, "Tacos"));
console.log(addLunchToEnd(["Pizza", "Tacos"], "Burger"));


function addLunchToStart(lunches, str) {
  let newArr = lunches.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`);
  return lunches;
}
console.log(addLunchToStart(["Burger", "Sushi"], "Pizza"));

function removeLastLunch(lunches) {
  if (lunches.length === 0) {
    console.log("No lunches to remove.");
  } else {
    let removedLunch = lunches.pop();
    console.log(`${removedLunch} removed from the end of the lunch menu.`);
  }
  return lunches;
}


function removeFirstLunch(lunches) {
  if (lunches.length === 0) {
    console.log("No lunches to remove.");
  } else {
    let newArr = lunches.shift();
    console.log(`${newArr} removed from the start of the lunch menu.`);
  }
  return lunches;
}


function getRandomLunch(lunches) {
  if (lunches.length === 0) {
    console.log("No lunches available.");
  } else {
    let randomNum = Math.floor(Math.random() * lunches.length);
    let randomElement = lunches[randomNum];
    console.log(`Randomly selected lunch: ${randomElement}`);
  }
}


function showLunchMenu(lunches) {
  if (lunches.length === 0) {
    console.log("The menu is empty.");
  } else {
    console.log(`Menu items: ${lunches.join(", ")}`);
  }
}
