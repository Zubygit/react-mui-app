import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Products from "../pages/Products";
import Categories from "../pages/Categories";
import AddProduct from "../pages/AddProduct";
import EditProduct from "../pages/EditProduct";
import AddCategory from "../pages/AddCategory";
import EditCategory from "../pages/EditCategory";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/products" element={<Products />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/add-product" element={<AddProduct />} />
<Route path="/edit-product/:id" element={<EditProduct />} />

<Route path="/add-category" element={<AddCategory />} />
<Route path="/edit-category/:id" element={<EditCategory />} />
    </Routes>
  );
}