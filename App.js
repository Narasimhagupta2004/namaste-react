import React from "react";
import ReactDom from "react-dom/client";

// const heading = React.createElement("h1", { id: "heading" }, "Hello world from react");

//JSX - HTML like sentence , it is a conventional way to write html and js together
// browser can't jsx - so by using babel(transpiler) it will convert js
//JSX - react element - JS Object

const heading = <h1>Hello world from JSX</h1>;

//what is functional component?
// It is javascript function which returns jsx element.

const HeaderLayout = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src="https://www.shutterstock.com/image-photo/gourmet-hamburger-melted-cheese-lettuce-260nw-2744948575.jpg"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const resList = {
  data: [
    {
      id: 1,
      resName: "Meghana Foods",
      cusine: "South Indian, Biryani",
      image:
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    },
    {
      id: 2,
      resName: "Narmada",
      cusine: "North Indian, Andhra",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
    },
    {
      id: 3,
      resName: "KFC",
      cusine: "Burger, Fried Chicken",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    },
    {
      id: 4,
      resName: "Domino's Pizza",
      cusine: "Pizza, Italian",
      image:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    },
    {
      id: 5,
      resName: "Paradise Biryani",
      cusine: "Hyderabadi, Biryani",
      image:
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    },
    {
      id: 6,
      resName: "McDonald's",
      cusine: "Burger, Fast Food",
      image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400",
    },
    {
      id: 7,
      resName: "Pizza Hut",
      cusine: "Pizza, Italian",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    },
    {
      id: 8,
      resName: "Udupi Grand",
      cusine: "South Indian, Dosa",
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400",
    },
    {
      id: 9,
      resName: "Chinese Wok",
      cusine: "Chinese, Noodles",
      image:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    },
    {
      id: 10,
      resName: "Burger King",
      cusine: "Burger, American",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400",
    },
  ],
};

const RestaurantCard = ({ resData }) => {
  const { image, cusine, resName } = resData;
  return (
    <div className="res-card">
      <img className="res-logo" alt="resl-log" src={image} />
      <h3>{resName}</h3>
      <h4>{cusine}</h4>
    </div>
  );
};
const BodyLayout = () => {
  return (
    <div className="body">
      <div className="search">Search</div>
      <div className="res-container">
        {resList.data.map((restaurant) => (
          <RestaurantCard key={restaurant.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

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
