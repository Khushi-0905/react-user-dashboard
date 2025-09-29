// src/routes/AppRoutes.js
import Home from "../pages/Home";
import User from "../pages/User";
import Category from "../pages/Category";
import SubCategory from "../pages/SubCategory";
import Country from "../pages/Country";
import State from "../pages/State";
import City from "../pages/City";

const AppRoutes = [
    { path: "/home", element: <Home /> },
    { path: "/user", element: <User /> },
    { path: "/category", element: <Category /> },
    { path: "/subcategory", element: <SubCategory /> },
    { path: "/country", element: <Country /> },
    { path: "/state", element: <State /> },
    { path: "/city", element: <City /> },
];

export default AppRoutes;
