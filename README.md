# Counter React Component

## Overview

This repository contains a simple React component called `Counter` that demonstrates state management and the usage of props in class-based React components. The component allows a user to increment, decrement, and update a username, while a child component, `ChangeColor`, dynamically changes the color of displayed text based on a prop value.

## Components

### 1. Counter

- **Description**:  
  The `Counter` component manages its own state with two fields:
  - `count`: an integer that stores the current count.
  - `user`: a string that represents the user's name.

- **Key Features**:
  - Displays a greeting including the current username.
  - A button ("Click") to change the `user` state to "Mahesh".
  - Displays the current value of `count`.
  - "Increment" and "decrement" buttons to modify the `count`.
    - The `count` cannot go below zero.
  - Renders a child component, `ChangeColor`, passing current `count` and `user` as props.

### 2. ChangeColor

- **Description**:  
  The `ChangeColor` component receives `count` and `user` as props from its parent (`Counter`). Based on the value of the `count` prop, it dynamically changes the text color:
    - Green if the `count` is 5 or more
    - Red if the `count` is less than 5

- **Props Used**:
  - `count` (Number): Determines the color of the text.
  - `user` (String): Displays the current user name.

## Usage of Props

Props are a fundamental concept in React that allow data to be passed from a parent component to its child components. In this example:

- The `Counter` component **passes props** to `ChangeColor`:
  ```js
  <ChangeColor count={this.state.count} user={this.state.user}/>
  ```
- The `ChangeColor` component **accesses props** using `this.props`:
  ```js
  style={{color: this.props.count >= 5 ? "green" : "red"}}
  ```
  and
  ```js
  State changed to {this.props.user}
  ```
- **Props are read-only** in child components; they receive the value provided by the parent. Any change in the parent's state related to the prop triggers a re-render in the child with the updated prop value.

## Getting Started

**To use these components in your project**:

1. Copy the `Counter` and `ChangeColor` class definitions into your React application's codebase.
2. Import and use the `Counter` component in your main application file (e.g., `App.js`):

   ```js
   import Counter from "./Counter";

   function App() {
     return (
       <div>
         <Counter />
       </div>
     );
   }

   export default App;
   ```

## Example UI

- A changing username, initially "Na", changes to "Mahesh" when "Click" button is pressed.
- A "Count" value that can be incremented and decremented.
- Below the buttons, a message "State changed to ..." will appear in green or red based on `count`.

---

## Summary

- **Props** are used to pass data and event handlers from parent to child components in React.
- Child components should treat props as immutable.
- In this example, `ChangeColor` uses props to determine both the display content and style.
