import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import Layout from "../components/Layout";
import { addCategory } from "../services/categoryService";

export default function AddCategory() {
  const navigate = useNavigate();

  const [category, setCategory] = useState({
    name: "",
    image: "",
  });

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addCategory(category);

    alert("Category Added Successfully");

    navigate("/categories");
  };

  return (
    <Layout>
      <Paper
        sx={{
          p: 4,
          maxWidth: 600,
          mx: "auto",
        }}
      >
        <Typography variant="h4" mb={3}>
          Add Category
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
            required
          />

          <TextField
            label="Image URL"
            name="image"
            value={category.image}
            onChange={handleChange}
            required
          />

          <Box display="flex" gap={2}>
            <Button
              type="submit"
              variant="contained"
            >
              Save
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