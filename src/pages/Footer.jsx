import React from "react";
import { Box, Typography, Link } from "@mui/material";

function Footer() {
  return (



    <Box
      component="footer"
      sx={{
        bgcolor: "#2e7d32",  // same green as navbar
        color: "white",
        py: 4,
        mt: 5,
        textAlign: "center",
      }}
    >
      {/* Links */}
      <Box sx={{ mb: 2 }}>
        <Link href="#home" underline="hover" color="inherit" sx={{ mx: 2 }}>
          Home
        </Link>
        <Link href="#blog" underline="hover" color="inherit" sx={{ mx: 2 }}>
          Blog
        </Link>
        
        <Link href="#Services" underline="hover" color="inherit" sx={{ mx: 2 }}>
          Services
        </Link>
      </Box>

      {/* Copyright */}
      <Typography variant="body2">
        © {new Date().getFullYear()} Wild Bloom | All rights reserved
      </Typography>
    </Box>
  );
}

export default Footer;
