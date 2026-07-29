import { useState } from "react";
import { Box, Toolbar } from "@mui/material";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const drawerWidth = 240;

export default function Layout({ children }) {
     const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
  return (
    <Box sx={{ display: "flex" }}>
      <Navbar  toggleDrawer={toggleDrawer}/>
      <Sidebar
      open={open}
  toggleDrawer={toggleDrawer}
/>
      
      

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          alignItems:"center",
          p: 7,
          width: `calc(100% - ${drawerWidth}px)`,
          bgcolor: "#ced1dc",
          minHeight: "100vh",
        }}
      >
        <Toolbar />

        {children}
      </Box>
    </Box>
  );
}