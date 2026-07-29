import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Avatar,
  Link,
} from "@mui/material";


export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "admin@gmail.com",
    password: "123456",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter email and password");
      return;
    }
    navigate("/dashboard");
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          minWidth:"600px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#f4f6f8f8",
        }}
      >
        <Paper
          elevation={8}
          sx={{
            width: "100%",
            p: 4,
            borderRadius: 3,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
          
             <Avatar
             src="/broken-image.jpg" />

            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Admin Login
            </Typography>

            <Typography color="text.secondary" mb={3}>
              Sign in to continue
            </Typography>

            <Box
              component="form"
              onSubmit={handleLogin}
              sx={{ width: "100%" }}
            >
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                margin="normal"
                value={formData.email}
                onChange={handleChange}
              />

              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                margin="normal"
                value={formData.password}
                onChange={handleChange}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{
                  mt: 3,
                  py: 1.5,
                }}
              >
                Login
              </Button>
              <Box
  sx={{
    display: "flex",
    justifyContent: "flex-end",
    mt: 2,
  }}
>
  <Link
    component="button"
    variant="body2"
    onClick={() => {
      console.info("I'm a button.");
    }}
  >
    Forgot Password?
  </Link>
</Box>

            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}