import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const drawerWidth = 240;

export default function Navbar({ toggleDrawer }) {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: "100%",
    ml: 0,
    left: 0,
    right: 0,
        height: 100,
      }}
    >
      <Toolbar sx={{ height: "100%" }}>
         <IconButton
          color="inherit"
          edge="start"
          onClick={toggleDrawer(true)}
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="h4"
          sx={{
            flexGrow: 1,
            fontWeight: 600,
            ms:10,
          }}
        >
          Admin Panel
        </Typography>

        <Box 
        sx={{
            display:"flex",
             alignItems:"center",
              gap:1,
              flexWrap:"nowrap",
              

        }}
        >
        
        
        
        </Box>
      </Toolbar>
    </AppBar>
  );
}