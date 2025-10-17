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

       // const jsxheading = <h1 className="head">Namaste React using JSX code </h1>;
//if we write it into multiple lines then we have to wrap this code inside  ( ) brackets.
//like this:-        // const jsxheading = (
                     //     <h1 className="head">
                     //         Namaste React using JSX code
                     //     </h1>
                     // );

       // console.log(jsxheading); // object

       // const root = ReactDOM.createRoot(document.getElementById("react-root1"));
       // root.render(jsxheading);



//React component:-
// 1. class based components:-old way to write the code
// 2. function based components:- new way to write the code(modern way) that's why our focus is on function based components.

// React Functional component:-Just a JS function which return some piece of JSX elment or react element.
// And mostly we used arrow function to write the functional component.
//Variable name should start with capital letter. otherwise react will treat it as HTML tag.or will give error.

//syntax 1-
//   const Heading = () => {
//       return ( <h1 className="head">Namaste React using Functional component 1</h1>
//       );
//   };


//syntax 2-if we write only single line of code then we can skip the return keyword and also the curly braces { }.

     //const Heading = () => ( <h1 className="head">Namaste React using Functional component 2</h1>);


     //const root1 = ReactDOM.createRoot(document.getElementById("react-root1"));
     //root1.render(<Heading />); //JSX way to call the functionalcomponent.
     //root1.render(Heading()); //JS way to call the functionalcomponent





//component composition:- means component inside the component.
         const Tittle = () => ( <h1 className="head">Namaste React using from Title variable</h1>);

         const HeadingComponet = () => (
              <div id="container">
              <Tittle />
              <Tittle ></Tittle>
           <h2>Namaste React using from HeadingComponent</h2>
              
            </div>
        );
           const root2 = ReactDOM.createRoot(document.getElementById("react-root1"));
            root2.render(<HeadingComponet />);
           //here making <div></div> is necessary.




// we can inject any JS code inside JSX using { } curly braces.
//example:-
    //const name = "Atul";

    //const GreetingComponent = () => (
       // <div>
          //    {name}
           //   {/* {100+200} */}
            //  {/* <h1>{name}</h1> */}
           // <h1> Hello, ! Welcome to ReactJS </h1>
       // </div>
    //);
         //const root3 = ReactDOM.createRoot(document.getElementById("react-root1"));
           // root3.render(<GreetingComponent />);

//similar we can inject any element inside the component using { } curly braces.



//And similar we can inject any element inside the element using { } curly braces.
       // const element1 = <h1>This is an element1 variable</h1>;
       // const element2 = () => (
      // <div>
              //  {element1}
       //     <h1>This is an element2 variable</h1>
       // </div>
       // );
       // const root4 = ReactDOM.createRoot(document.getElementById("react-root1"));
       //     root4.render(element2());
