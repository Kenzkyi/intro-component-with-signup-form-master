const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const form = document.querySelector("form");

const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (firstName.children[0].children[0].value === "") {
    firstName.children[0].children[0].style.outline =
      "1px solid hsl(0, 100%, 74%)";
    firstName.children[1].style.display = "inline-block";
    firstName.children[0].children[1].style.display = "block";
  } else {
    firstName.children[0].children[0].style.outline =
      "1px solid hsl(246, 25%, 77%)";
    firstName.children[1].style.display = "none";
    firstName.children[0].children[1].style.display = "none";
  }

  if (lastName.children[0].children[0].value === "") {
    lastName.children[0].children[0].style.outline =
      "1px solid hsl(0, 100%, 74%)";
    lastName.children[1].style.display = "inline-block";
    lastName.children[0].children[1].style.display = "block";
  } else {
    lastName.children[0].children[0].style.outline =
      "1px solid hsl(246, 25%, 77%)";
    lastName.children[1].style.display = "none";
    lastName.children[0].children[1].style.display = "none";
  }

  if (!validateEmail(email.children[0].children[0].value)) {
    email.children[0].children[0].style.outline = "1px solid hsl(0, 100%, 74%)";
    email.children[1].style.display = "inline-block";
    email.children[0].children[1].style.display = "block";
  } else {
    email.children[0].children[0].style.outline =
      "1px solid hsl(246, 25%, 77%)";
    email.children[1].style.display = "none";
    email.children[0].children[1].style.display = "none";
  }

  if (password.children[0].children[0].value === "") {
    password.children[0].children[0].style.outline =
      "1px solid hsl(0, 100%, 74%)";
    password.children[1].style.display = "inline-block";
    password.children[0].children[1].style.display = "block";
  } else {
    password.children[0].children[0].style.outline =
      "1px solid hsl(246, 25%, 77%)";
    password.children[1].style.display = "none";
    password.children[0].children[1].style.display = "none";
  }
  if (
    firstName.children[0].children[0].value === "" ||
    lastName.children[0].children[0].value === "" ||
    !validateEmail(email.children[0].children[0].value) ||
    password.children[0].children[0].value === ""
  ) {
    return;
  }
  alert("Sign up successful");

  console.log(
    firstName.children[0].children[0].value,
    lastName.children[0].children[0].value,
    email.children[0].children[0].value,
    password.children[0].children[0].value
  );
});
