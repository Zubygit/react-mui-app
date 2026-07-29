import { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Layout from "../components/Layout";
import ProductTable from "../components/ProductTable";

import {
  getProducts,
  deleteProduct,
} from "../services/productService";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);

const productsPerPage = 10;

  const navigate = useNavigate();

  const loadProducts = async () => {
    const res = await getProducts();
      console.log(res.data.length);
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  const handleEdit = (id) => {
    navigate(`/edit-product/${id}`);
  };
  const handlePageChange = (event, value) => {
  setPage(value);
};
const startIndex = (page - 1) * productsPerPage;
const endIndex = startIndex + productsPerPage;

const currentProducts = products.slice(startIndex, endIndex);
  return (
    <Layout>
      <Typography variant="h4" mb={2}>
        Products
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/add-product")}
      >
        Add Product
      </Button>

    <ProductTable
  products={currentProducts}
  handleDelete={handleDelete}
  handleEdit={handleEdit}
/>
      <Stack
  spacing={2}
  sx={{
    mt: 3,
    display: "flex",
    alignItems: "center",
  }}
>
  <Pagination 
   count={Math.ceil(products.length / productsPerPage)}
  page={page}
  color="primary"
  onChange={(event, value) => setPage(value)}
  />
</Stack>
    </Layout>
  );
}