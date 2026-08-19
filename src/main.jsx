import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import MyComponent1 from "./MyComponent1.jsx";
import MyComponent2 from "./MyComponent2.jsx";
import ParentComponent from "./ParentComponent.jsx";
import ParentComponent2 from "./ParentComponent2.jsx";
import MyComponent3 from "./MyComponent3.jsx";
import MyComponent4 from "./MyComponent4.jsx";

/**
 * Cách viết thứ 1: rối hơn
 */
// const items = ["JavaScript", "ES6", "TypeScript"];
// const elements = React.createElement(
//   "section",
//   { id: "technologies" },
//   React.createElement("h1", null, "Programming Languages"),
//   React.createElement(
//     "ul", 
//     { className: "technologies" },
//     items.map((technology, i) => React.createElement(
//       "li",
//       { key: i },
//       technology
//     ))
//   )
// );

// createRoot(document.getElementById("root")).render(elements);

/**
 * Cách viết thứ 2: ngắn gọn hơn
 */
// createRoot(document.getElementById("root")).render(<App/>);

/**
 * Khai báo Functional Component
 */
// createRoot(document.getElementById("root")).render(<MyComponent1 />);

/**
 * Khai báo Class Component
 */
// createRoot(document.getElementById("root")).render(<MyComponent2 />);

/**
 * Truyền dữ liệu từ component cha sang component con bằng props
 */
// createRoot(document.getElementById("root")).render(<ParentComponent />);
// createRoot(document.getElementById("root")).render(<ParentComponent2 />);

/**
 * Khởi tạo state trong component
 */
// createRoot(document.getElementById("root")).render(<MyComponent3 />);

/**
 * Vòng đời của 1 component
 */
createRoot(document.getElementById("root")).render(<MyComponent4 />);