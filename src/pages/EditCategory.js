import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import Layout from "../components/Layout";
import {
  getCategories,
  updateCategory,
} from "../services/categoryService";

export default function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [category, setCategory] = useState({
    name: "",
    image: "",
  });

  useEffect(() => {
    loadCategory();
  }, []);

  const loadCategory = async () => {
    const res = await getCategories();

    const data = res.data.find(
      (item) => item.id === Number(id)
    );

    if (data) {
      setCategory(data);
    }
  };

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateCategory(id, category);

    alert("Category Updated Successfully");

    navigate("/categories");
  };

  return (
    <Layout>
      <Paper sx={{ p: 4, maxWidth: 600, mx: "auto" }}>
        <Typography variant="h4" mb={3}>
          Edit Category
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          display="flex"
          flexDirection="column"
          gap={2}
        >
          <TextField
            label="Category Name"
            name="name"
            value={category.name}
            onChange={handleChange}
          />

          <TextField
            label="Image URL"
            name="image"
            value={category.image}
            onChange={handleChange}
          />

          <Box display="flex" gap={2}>
            <Button type="submit" variant="contained">
              Update
            </Button>

            <Button
              variant="outlined"
              onClick={() => navigate("/categories")}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Layout>
  );
}