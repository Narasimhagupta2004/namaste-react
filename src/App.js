import React, { lazy, Suspense } from "react";
import ReactDom from "react-dom/client";
import HeaderLayout from "./Components/HeaderLayout";
import BodyLayout from "./Components/BodyLayout";
// import About from "./Components/About";
import RestaurantMenu from "./Components/RestaurantMenu";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Debounce from "./Components/Debounce";

const About = lazy(() => {
  return import("./Components/About");
});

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
      <BodyLayout />
    </div>
  );
};

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <HeaderLayout />
        <Routes>
          <Route path="/" element={<BodyLayout />} />
          <Route
            path="/about"
            element={
              <Suspense fallback={<h1>Loading...</h1>}>
                <About />
              </Suspense>
            }
          />
          <Route path="/restaurant/:id" element={<RestaurantMenu />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};
const root = ReactDom.createRoot(document.getElementById("root"));
root.render(<App />);
