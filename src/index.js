
import React from "react";
import ReactDOM from "react-dom/client";



//Component is just a Javascript function
//Components must start with a capital letter
//Since Hook, function component is the standard
//function must return so that the component can be rendered
function App() {// App is the parent component and MyComponent is the child component
  //Return a JSX = Javascript XML
  //declarative
  //if have multiple element use div
  // if wanna style , use div
  //if dun wanna style, use <>
  return (
  <div id="root"> 
     <h1>Jiayi's Pizza Co</h1>
    <img src="pizza.png" alt="Spinach Pizza" width="100" />

    <MyComponent />
    <p>10</p>
  </div>
 )
}

function MyComponent(){ //follow naming convention
  return (
  <div><h2>Spinach Pizza</h2>
  <p> Tomato, Mozarella</p>
 

  </div>
  )
}


const root = ReactDOM.createRoot(document.getElementById("root")); //html file in public ,root is in the div code
root.render(<App />)



