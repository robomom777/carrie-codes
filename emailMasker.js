function maskEmail(email) {
  let atPosition = email.indexOf("@");
  let username = email.slice(0, atPosition);

  let firstLetter = username.slice(0, 1);
  let maskedMiddle = "*".repeat(username.length - 2);
  let lastLetter = username.slice(-1);
  let domain = email.slice(atPosition);

  return firstLetter + maskedMiddle + lastLetter + domain;
}

let email = "apple.pie@example.com";

console.log(maskEmail(email));