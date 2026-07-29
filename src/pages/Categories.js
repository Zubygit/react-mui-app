import { useEffect, useState } from "react";
import { Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

import Layout from "../components/Layout";
import CategoryTable from "../components/CategoryTable";

import {
  getCategories,
  deleteCategory,
} from "../services/categoryService";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  const navigate = useNavigate();

  const loadCategories = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  useEffect(() => {
    loadCategories();
  }, []);

 const handleDelete = async (id) => {
  alert("Delete clicked: " + id);

  try {
    const res = await deleteCategory(id);
    console.log(res);

    alert("Deleted Successfully");

    loadCategories();
  } catch (error) {
    console.log(error);
    alert("Delete Failed");
  }
};

  const handleEdit = (id) => {
    navigate(`/edit-category/${id}`);
  };

  return (
    <Layout>
      <Typography variant="h4" mb={2}>
        Categories
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/add-category")}
      >
        Add Category
      </Button>

      <CategoryTable
        categories={categories}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    </Layout>
  );
}