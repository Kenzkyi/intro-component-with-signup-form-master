# Frontend Mentor - Intro component with sign up form solution

This is a solution to the [Intro component with sign up form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/intro-component-with-signup-form-5cf91bd49edda32581d28fd1). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

A well responsive sign up form built with html, css and javascript

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Receive an error message when the `form` is submitted if:
  - Any `input` field is empty. The message for this error should say _"[Field Name] cannot be empty"_
  - The email address is not formatted correctly (i.e. a correct email address should have this structure: `name@host.tld`). The message for this error should say _"Looks like this is not an email"_

### Screenshot

![sign up form](<Screenshot 2025-09-01 at 10.10.50.png>)

### Links

- Solution URL: [Here is the frontend challenge](https://www.frontendmentor.io/challenges/intro-component-with-signup-form-5cf91bd49edda32581d28fd1)
- Live Site URL: [Sign up form](https://intro-component-with-signup-form-ma-tau.vercel.app/)

## My process

I started with html templates and then css . then moved to javascript which i used to handle error

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox

### What I learned

I can actually use the parent to target alot of children under it . instead of calling all element using their id

```js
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
```

### Continued development

The way i handled my error

## Author

- Website - [Sign up form](https://intro-component-with-signup-form-ma-tau.vercel.app/)
- Frontend Mentor - [@Kenzkyi](https://www.frontendmentor.io/profile/Kenzkyi)
- Twitter - [@EkeneOkoye20](https://www.twitter.com/EkeneOkoye20)
