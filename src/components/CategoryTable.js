import Layout from "./Layout";
import {Typography } from "@mui/material";

export default function Dashboard() {
  return (
    <Layout>
      
         <Typography 
      variant="h3"
      sx={{ mt: 20}}
      align="center"
      >
         Welcome to the Admin Dashboard.
      </Typography>

     

     
    </Layout>
  );
}