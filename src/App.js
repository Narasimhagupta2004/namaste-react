import React from "react";
import ReactDom from "react-dom/client";
import HeaderLayout from "./Components/HeaderLayout";
import BodyLayout from "./Components/BodyLayout";
// const heading = React.createElement("h1", { id: "heading" }, "Hello world from react");

//JSX - HTML like sentence , it is a conventional way to write html and js together
// browser can't jsx - so by using babel(transpiler) it will convert js
//JSX - react element - JS Object

const heading = <h1>Hello world from JSX</h1>;

//what is functional component?
// It is javascript function which returns jsx element.






const AppLayout = () => {
  return (
    <div className="app">
      <HeaderLayout />
      <BodyLayout />
    </div>
  );
};
const root = ReactDom.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
