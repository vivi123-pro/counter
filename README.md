Project Description
A simple yet interactive React counter application that demonstrates core React concepts including state management, props, form handling, and routing. The app allows users to increment, decrement, and set custom counter values through a user-friendly form interface.

Features
Increment and decrement counter with buttons

Set custom counter value using a form input

Controlled form component with validation

Clean, responsive UI with Tailwind CSS

Organized project structure with pages and components folders

Routing setup with React Router

Technologies Used
React 18

React Router 6

Tailwind CSS

JavaScript ES6+

Installation Instructions
Prerequisites
Node.js (version 14 or higher)

npm or yarn package manager

Step-by-Step Setup
Create a new React application

bash
npx create-react-app counter-app
cd counter-app
Install React Router

bash
npm install react-router-dom
Install Tailwind CSS

bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
Configure Tailwind CSS

Update tailwind.config.js:

javascript
module.exports = {
content: [
"./src/**/*.{js,jsx,ts,tsx}",
],
theme: {
extend: {},
},
plugins: [],
}
Add Tailwind directives to src/index.css:

Start the development server

bash
npm start
The application will open automatically at http://localhost:3000

Usage Guidelines
Basic Counter Operations
Increment Counter

Click the green "Increment" button

Counter value increases by 1 with each click

Decrement Counter

Click the red "Decrement" button

Counter value decreases by 1 with each click

Set Custom Value

Enter any number in the input field

Click the "Set" button or press Enter

Counter updates to the entered value

Input field clears automatically after setting

Form Validation
Only valid numbers are accepted

Empty or invalid inputs are ignored

The counter remains unchanged if invalid input is submitted

Project Structure
text
counter-app/
├── src/
│ ├── components/
│ │ └── Counter.jsx # Reusable counter component
│ ├── pages/
│ │ └── Home.jsx # Main page with state management
│ ├── App.jsx # Routing configuration
│ ├── index.js # Application entry point
│ └── index.css # Global styles with Tailwind
├── package.json
└── tailwind.config.js
Component Architecture
App.jsx: Handles routing only, keeping routing logic separate from state management

Home.jsx: Parent component that manages counter state and form input state, handles all business logic

Counter.jsx: Child component that receives props and displays UI, responsible for rendering buttons and form

Data Flow
State is managed in the Home component

Data and functions are passed as props to Counter component

User interactions in Counter component trigger passed functions

Functions update state in Home component

Updated state flows back to Counter via props

Key Concepts Demonstrated
useState Hook: Managing counter value and form input

Props: Passing data and functions between components

Form Handling: Controlled components and form submission

Event Handling: Button clicks and form submissions

Conditional Rendering: UI updates based on state

React Router: Navigation setup

Tailwind CSS: Responsive styling
