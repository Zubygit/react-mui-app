import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import Layout from "../components/Layout";
import {
  getProduct,
  updateProduct,
} from "../services/productService";
import { getCategories } from "../services/categoryService";

export default function EditProduct() {
  const { id } = useParams();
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
    loadProduct();
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  const loadProduct = async () => {
    const res = await getProduct(id);

    setProduct({
      title: res.data.title,
      price: res.data.price,
      description: res.data.description,
      categoryId: res.data.category.id,
      images: res.data.images,
    });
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

  try {
    await updateProduct(id, {
      title: product.title,
      price: Number(product.price),
      description: product.description,
      categoryId: Number(product.categoryId),
      images: product.images,
    });

    alert("Product Updated Successfully");
    navigate("/products");
  } catch (error) {
    console.log(error.response?.data || error);
    alert("Update Failed");
  }
};

  return (
    <Layout>
      <Paper sx={{ p: 4, maxWidth: 700, mx: "auto" }}>
        <Typography variant="h4" mb={3}>
          Edit Product
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          display="flex"
          flexDirection="column"
          gap={2}
        >
          <TextField
            label="Title"
            name="title"
            value={product.title}
            onChange={handleChange}
          />

          <TextField
            label="Price"
            name="price"
            type="number"
            value={product.price}
            onChange={handleChange}
          />

          <TextField
            label="Description"
            name="description"
            multiline
            rows={4}
            value={product.description}
            onChange={handleChange}
          />

          <TextField
            select
            label="Category"
            name="categoryId"
            value={product.categoryId}
            onChange={handleChange}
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
          />

          <Box display="flex" gap={2}>
            <Button type="submit" variant="contained">
              Update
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