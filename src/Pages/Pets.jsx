import React, { useEffect, useState } from "react";
import API from "../Api";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Grid,
  Box,
  CircularProgress,
} from "@mui/material";

const Pets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await API.get("/api/pets/");
        setPets(res.data || []);
      } catch (err) {
        console.error("Error fetching pets:", err);
        setPets([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (pets.length === 0) {
    return (
      <Typography variant="h6" align="center" mt={10}>
        No pets available at the moment.
      </Typography>
    );
  }

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Available Pets
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {pets.map((pet) => (
          <Grid item key={pet._id}>
            <Card
              sx={{
                width: 250,
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: 6,
                },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={pet.image || "https://via.placeholder.com/250x200?text=Pet+Image"}
                alt={pet.name || "Unknown Pet"}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {pet.name || "Unknown Pet"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {pet.species || "Unknown"} • {pet.breed || "Unknown"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Age: {pet.age || "N/A"}
                </Typography>
                <Typography variant="body1" color="primary" fontWeight="bold" mt={1}>
                  💲{pet.price || 0}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                  Seller: {pet.seller?.name || "Unknown"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Pets;
