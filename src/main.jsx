import { Suspense } from "react";
import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/js/bootstrap.js";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
// import App from "./App.jsx";
import Home from "./componenets/0-home/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./componenets/2-about/About";
import Main from "./componenets/3-main/Main";
import Contact from "./componenets/4-contact/Contact";
import Testimonial from "./componenets/6-testimonials/Testimonials";
import Divider from "./componenets/7-divider/Divider";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <h1>Sorry ....</h1>,
  },

  {
    path: "/about",
    element: <About />,
  },

  {
    path: "/main",
    element: <Main />,
  },

  {
    path: "/testimonial",
    element: <Testimonial />,
  },

  {
    path: "/contact",
    element: <Contact />,
    errorElement: <h1>Sorry ....</h1>,
  },

  {
    path: "/divider",
    element: <Divider />,
    errorElement: <h1>Sorry ....</h1>,
  },

  {
    path: "/divider",
    element: <Divider />,
  
  },  
]);

const loadingMarkup = (
  <div className="py-4 text-center">
    <h2>Loading...</h2>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
    <Suspense fallback={loadingMarkup}>{/* <App /> */}</Suspense>
  </React.StrictMode>
);
