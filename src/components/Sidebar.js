import {
  Drawer,
  Box,
  Toolbar,
  List,
  ListItem,
  ListItemIcon,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { Link } from "react-router-dom";
import LogoutIcon from '@mui/icons-material/Logout';

const drawerWidth = 240;

export default function Sidebar({ open, toggleDrawer }) {
  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={toggleDrawer(false)}
      sx={{
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#1E293B",
          color: "#fff",
        },
      }}
    >
      <Box
        sx={{ width: drawerWidth }}
        role="presentation"
        onClick={toggleDrawer(false)}
      >
        <Toolbar />

        <List>
          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/dashboard"
              sx={{
                py: 1.5,
                "&:hover": {
                  backgroundColor: "#334155",
                },
              }}
            >
              <ListItemText
                primary="Dashboard"
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: "#fff",
                    },
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/products"
              sx={{
                py: 1.5,
                "&:hover": {
                  backgroundColor: "#334155",
                },
              }}
            >
              <ListItemText
                primary="Products"
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: "#fff",
                    },
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/categories"
              sx={{
                py: 1.5,
                "&:hover": {
                  backgroundColor: "#334155",
                },
              }}
            >
              <ListItemText
                primary="Categories"
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: "#fff",
                    },
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/"
              sx={{
                py: 1.5,
                "&:hover": {
                  backgroundColor: "#EF4444",
                },
              }}
            >
                 
              <ListItemText
                primary="Logout"
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: "#fff",
                    },
                  },
                }}
              />
              <ListItemIcon sx={{ color: "#fff", minWidth: 40 }}>
                 <LogoutIcon />
                 </ListItemIcon>
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
}