**Answer to the following questions:**

**What is JSX, and why is it used?** <br>
**Answer:** JSX(JavaScript XML) is a syntax extension for JavaScript that lets us write HTML-like code inside React. 
JSX is used because it makes React code more readable, familier and declarative for developers.
While it looks like HTML , React processes JSX into highly optimized JavaScript code, which can improve rendering performance.

**What is the difference between State and Props?** <br>
**Answer:** Difference between State and Props: <br>
1. State - Internal data storage of a component.<br> Props - Data passed from parent to child component. 
2. State can be updated using setState or useState(mutable). <br> Props is read-only(immutable)
3. State defined inside component itself. <br> Props defined in parent,then passed to child.
4. State is used to manage dynamic data that changes <br> Props is used to pass configuration/data to a component.

**What is the useState hook, and how does it work?** <br>
**Answer:**  **useState** hook is a React hook used for managing state in functional components. <br>
Syntax: 
const [count, setCount] = useState (0); <br>
How it works: <br>
count - the current state value. <br>
setCount - function to update the state. <br>
Initial value= 0 <br>

**How can you share state between components in React?** <br>
**Answer:** **Ways to share state:**
1. Lift State Up : Move state to the nearest common parent and pass it down by props.
2. Context API : Share state globally without prop drilling.
3. State management libraries : (Redux, Zustand, Recoil) for large apps. <br>

**How is event handling done in React?** <br>
**Answer:** Event handling in React is very similar to handling events in regular HTML, but with some key differences :
1. CamelCase Naming: React events are named using camelCase, not lowercase (ex: onClick instead of onclick).
2. Pass a function: We can pass a JavaScript function as the event handler, not a string (ex: onClick={handleClick} not onclick="handleClick()".
3. Synthetic Events: React uses Synthetic Events for cross-browser compatibility.
