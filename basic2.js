import React from "react";
import ReactDOM from "react-dom/client";

//React.createElement => object{} => HTML(DOM) element after render

const heading = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement(
      "div",
      { id: "child", key: "child1" }, // outer key 
      [
        React.createElement("h1", { key: "h1a" }, "My name is Atul!"), // inner keys 
        React.createElement("h2", { key: "h2a" }, "I am h2 tag!")
      ]
    ),
    React.createElement(
      "div",
      { id: "child", key: "child2" }, // outer key 
      [
        React.createElement("h1", { key: "h1b" }, "I am h1 tag!"),
        React.createElement("h2", { key: "h2b" }, "I am h2 tag!")
      ]
    )
  ]
);

console.log(heading); // object

const root = ReactDOM.createRoot(document.getElementById("react-root1"));
root.render(heading);


