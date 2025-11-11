const express = require("express");
const router = express.Router();
const { getPets, addPet } = require("../controllers/petController");

// Public endpoint to get pets
router.get("/", getPets);

// Add new pet
router.post("/", addPet);

module.exports = router;
