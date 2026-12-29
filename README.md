
##  Project Structure

```text
react-fundamentals/
├── public/
├── src/
│   ├── components/
│   │   ├── ProfileCard.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Counter.jsx
│   │   ├── LiveTextPreview.jsx
│   │   ├── PasswordToggle.jsx
│   │   ├── StudentList.jsx
│   │   ├── DigitalClock.jsx
│   │   └── ThemeSwitcher.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```


## Questions and Answers

### 1. What is React, and why do we use it instead of manually updating the DOM?

React is a JavaScript library used to build user interfaces. It lets us create reusable components and update the screen when data changes, instead of manually finding and changing DOM elements each time.

### 2. What is a Single Page Application? How is it different from a traditional multi-page application?

A Single Page Application (SPA) loads one main HTML page and updates its content as we move between views. A traditional multi-page application usually loads a new HTML page from the server whenever we navigate to another page.

### 3. Does using React automatically mean an application is an SPA? Explain briefly.

No. React is used to build user interfaces, but it does not automatically make an application an SPA. The way routing and page navigation are set up determines whether it behaves like an SPA.

### 4. What is the purpose of the root element, `createRoot()` and `root.render()`?

The root element is the HTML element where the React app is displayed. `createRoot()` connects React to that element, and `root.render()` displays the main React component inside it.

### 5. What is JSX? Mention two differences between JSX and HTML.

JSX is a syntax that lets us write HTML-like markup inside JavaScript. Unlike HTML, JSX uses `className` instead of `class`, and JavaScript expressions are written inside curly braces `{}`.

### 6. What is the difference between props and state?

Props are values passed from a parent component to a child component, while state is data managed inside a component. Props are read-only to the receiving component, but state can be updated using its setter.

### 7. What happens when a state setter is called? Does every re-render necessarily change the DOM?

Calling a state setter asks React to render the component again with the updated state. A re-render does not always change the actual DOM; React updates only the parts that need to change.

### 8. What are the mounting, updating and unmounting phases?

- **Mounting:** Happens when a component is added to the screen.
- **Updating:** Happens when its props or state change.
- **Unmounting:** Happens when the component is removed from the screen.

### 9. What is the difference between the render phase and the commit phase?

During the render phase, React figures out what the UI should look like. During the commit phase, React applies the required changes to the DOM.

### 10. Why do we use keys when rendering lists?

Keys help React identify each item in a list when items are added, removed or reordered. We should use a unique and stable key, such as an item's ID, so React can update the list correctly.

### 11. What is `useEffect`? What does its dependency array control?

`useEffect` is a Hook used to run side-effect code, such as fetching data or setting up a timer, after a render.

Its dependency array controls when the effect runs:

- **No dependency array:** Runs after every render.
- **Empty array `[]`:** Runs after the initial mount (with possible development Strict Mode re-execution).
- **Dependencies `[value]`:** Runs after the initial mount and when the specified values change.

### 12. Why is cleanup required for timers or subscriptions?

Cleanup stops timers or removes subscriptions when they are no longer needed. This prevents unwanted repeated work, memory leaks and updates from old effects.

### 13. What is prop drilling, and how can `useContext` help?

Prop drilling means passing data through several components just to reach a deeply nested component. `useContext` lets components read shared data directly from a context, without passing it through every level.

### 14. Name the Rules of Hooks. Briefly explain the purpose of `useRef` and `useReducer`.

The Rules of Hooks are:

1. Call Hooks only at the top level, not inside loops, conditions or nested functions.
2. Call Hooks only inside React function components or custom Hooks.

- **`useRef`:** Stores a value that stays between renders without causing a re-render when changed.
- **`useReducer`:** Manages state using a reducer function and actions.

### 15. What is Vite, and why do we use it to create a React project?

Vite is a fast development tool used to set up and run frontend projects such as React apps. It provides a quick development server and build tools, making it easy to start and work on a project.

### 16. What is a controlled input, and why do we use one?

A controlled input is a form field whose value is managed by React state. We use it to keep the input and application data in sync, making it easier to validate and handle form submissions.

---

## Practical Exercises

The React Fundamentals exercises are implemented using individual reusable components inside the `src/components/` folder.
