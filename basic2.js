import React from "react";
import ReactDOM from "react-dom/client";

//const heading = React.createElement(
//   "div",
//   { id: "parent" },
//   [
//     React.createElement(
//       "div",
//       { id: "child", key: "child1" }, // outer key 
//       [
//         React.createElement("h1", { key: "h1a" }, "My name is Atul!"), // inner keys 
//         React.createElement("h2", { key: "h2a" }, "I am h2 tag!")
//       ]
//     ),
//     React.createElement(
//       "div",
//       { id: "child", key: "child2" }, // outer key 
//       [
//         React.createElement("h1", { key: "h1b" }, "I am h1 tag!"),
//         React.createElement("h2", { key: "h2b" }, "I am h2 tag!")
//       ]
//     )
//   ]
// );

// console.log(parent); // object

// const root = ReactDOM.createRoot(document.getElementById("react-root"));
// root.render(heading);




// ------------------------------------------------------------
//React.createElement => object{} => HTML(DOM) element after render

      // const heading = React.createElement(
      //     "h1",
      //     { id: "heading" },
      //     "Namaste React using using react element"
     // );

     // console.log(heading); // object

     // const root = ReactDOM.createRoot(document.getElementById("react-root1"));
     // root.render(heading);


// ------------------------------------------------------------
//JSX => Babel transpiled it to => React.createElement() => Object => HTML(DOM)

       const jsxheading = <h1 className="head">Namaste React using JSX code </h1>;
//if we write it into multiple lines then we have to wrap this code inside  ( ) brackets.
//like this:-        // const jsxheading = (
                     //     <h1 className="head">
                     //         Namaste React using JSX code
                     //     </h1>
                     // );

       console.log(jsxheading); // object

       const root = ReactDOM.createRoot(document.getElementById("react-root1"));
       root.render(jsxheading);


