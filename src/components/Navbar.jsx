import React from "react";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';


function navbar() {

  return (
    <>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
        {/* navbar */}
        <section id="navbar" >
          <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
              <Toolbar>
                <IconButton
                  size="large"
                  edge="start"
                  color="inherit"
                  aria-label=""
                  sx={{ mr: 2 }}
                >
                  {/* <MenuIcon /> */}
                </IconButton>
                <img
                  src="https://img.icons8.com/color/96/000000/natural-food.png"
                  alt="Logo"
                  className="h-12 w-12 object-cover rounded-full shadow-md cursor-pointer"
                />

                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                  WILD BLOOM
                </Typography>
                <Button href="#navbar" color="inherit">HOME</Button>
                <Button href="#blog" color="inherit">BLOG</Button>
                <Button href="#services" color="inherit">SERVICES</Button>
              </Toolbar>
            </AppBar>
          </Box>
        </section>

        {/* home */}

        <section id="home"
          className="row"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80')",
            backgroundAttachment: "fixed", // Parallax effect
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "white",
            padding: "0 20px",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.5)", // overlay for readability
              padding: "40px",
              borderRadius: "12px",
              maxWidth: "800px",
            }}
          >
            <h1
              style={{
                fontSize: "3rem",
                fontWeight: "bold",
                fontFamily: "Poppins, sans-serif",
                marginBottom: "20px",
              }}
            >
              Welcome to WildBloom 🌿
            </h1>

            <p
              style={{
                fontSize: "16px",
                lineHeight: "1.8",
                color: "#f1f1f1",
                fontFamily: "Poppins, sans-serif",
                margin: 0,
              }}
            >
              From simple garden landscapes to resort-style luxury outdoor living
              spaces, our team of expert landscaping professionals is dedicated to
              providing you with the most reliable, professional, and top-notch
              service.
            </p>
          </div>
        </section>
        <br />
        <br />
        {/* blog */}

        <h1 className="py-16 bg-gray-50 d-flex justify-content-center align-item-center">BLOG</h1>
        <section id="blog" className="py-16 bg-gray-50 d-flex justify-content-center align-item-center">

          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {/* Card 1 */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800">Outdoor Patio</h3>
                  <p className="mt-2 text-gray-600">
                    Our property features a beautiful, private outdoor area with seating and a pool.
                  </p>
                </div>

              </div>
              <br />
              {/* Card 2 */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800">Full Kitchen</h3>
                  <p className="mt-2 text-gray-600">
                    A fully stocked kitchen with all modern amenities provides a peaceful cooking environment.
                  </p>
                </div>

              </div>
              <br />
              {/* Card 3 */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800">Comfortable Bedding</h3>
                  <p className="mt-2 text-gray-600">
                    With three newly updated bedrooms you will be sleeping soundly during your stay.
                  </p>
                </div>

              </div>

            </div>
          </div>
        </section>

      </section>
    </>
  );
}

export default navbar;
