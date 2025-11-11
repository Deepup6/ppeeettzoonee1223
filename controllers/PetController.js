const Pet = require("../Models/Pet");

exports.getPets = async (req, res) => {
  try {
    const pets = await Pet.find().populate("seller", "name email");
    res.json(pets);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

exports.addPet = async (req, res) => {
  const { name, species, breed, age, price, image, seller } = req.body;
  try {
    const pet = new Pet({ name, species, breed, age, price, image, seller });
    await pet.save();
    res.json(pet);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};
