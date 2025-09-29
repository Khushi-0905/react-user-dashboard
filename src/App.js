import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";
import LoginPage from "./features/LoginPage";
import { useSelector } from "react-redux";
import AppRoutes from "./route/AppRoutes";

function App() {
  const { isLoggedIn } = useSelector((state) => state.auth);

  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected routes */}
      {isLoggedIn ? (
        <Route element={<Layout />}>
          {AppRoutes.map(({ path, element }, index) => (
            <Route key={index} path={path} element={element} />
          ))}
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/login" />} />
      )}
    </Routes>
  );
}

export default App;


// import { Routes, Route } from "react-router-dom";
// import Layout from "./layout/Layout";
// import Home from "./pages/Home";
// import User from "./pages/User";
// import Category from "./pages/Category";
// import SubCategory from "./pages/SubCategory";
// import Country from "./pages/Country";
// import State from "./pages/State"; //  Import State component
// import City from "./pages/City"; //  Import State component

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Layout />}>
//         <Route index element={<Home />} />
//         <Route path="user" element={<User />} />
//         <Route path="category" element={<Category />} />
//         <Route path="subcategory" element={<SubCategory />} />
//         <Route path="country" element={<Country />} />
//         <Route path="state" element={<State />} /> {/* ✅ Add State route */}
//         <Route path="city" element={<City />} /> {/* ✅ Add City route */}
//       </Route>
//     </Routes>
//   );
// }

// export default App;
