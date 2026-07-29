import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import Layout from "../components/Layout";
import { addProduct } from "../services/productService";
import { getCategories } from "../services/categoryService";

export default function AddProduct() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    images: [""],
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "image") {
      setProduct({
        ...product,
        images: [value],
      });
    } else {
      setProduct({
        ...product,
        [name]: value,
      });
    }
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    title: product.title,
    price: Number(product.price),
    description: product.description,
    categoryId: Number(product.categoryId),
    images: product.images,
  };

  console.log("Payload:", payload);

  try {
    const res = await addProduct(payload);

    console.log("Success:", res.data);
    alert("Product Added Successfully");
    navigate("/products");
  } catch (error) {
    console.log("Status:", error.response?.status);
    console.log("Response:", error.response?.data);
    console.log("Error:", error);

    alert(JSON.stringify(error.response?.data));
  }
};
  

  

  return (
    <Layout>
      <Paper sx={{ p: 4, maxWidth: 700, mx: "auto" }}>
        <Typography variant="h4" mb={3}>
          Add Product
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          display="flex"
          flexDirection="column"
          gap={2}
        >
          <TextField
            label="Product Title"
            name="title"
            value={product.title}
            onChange={handleChange}
            required
          />

          <TextField
            label="Price"
            name="price"
            type="number"
            value={product.price}
            onChange={handleChange}
            required
          />

          <TextField
            label="Description"
            name="description"
            multiline
            rows={4}
            value={product.description}
            onChange={handleChange}
            required
          />

          <TextField
            select
            label="Category"
            name="categoryId"
            value={product.categoryId}
            onChange={handleChange}
            required
          >
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Image URL"
            name="image"
            value={product.images[0]}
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
              onClick={() => navigate("/products")}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Layout>
  );
}