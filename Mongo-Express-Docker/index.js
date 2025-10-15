import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/myfirstmongodb")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Could not connect to MongoDB", err));

const spellSchema = new mongoose.Schema({
  name: String,
  doDamage: Boolean,
  damage: Number,
  type: String,
  range: Number,
});

const Spell = mongoose.model("Spell", spellSchema);

app.get("/spells", async (req, res) => {
  try {
    const spell = await Spell.find();
    res.json(spell);
  } catch (error) {
    res.status(500).send({ error: "Failed to fetch spell list" });
  }
});
app.post("/spells", async (req, res) => {
  try {
    const newSpell = new Spell(req.body);
    await newSpell.save();
    res.json(newSpell);
  } catch (error) {
    res.status(500).send({ error: "Failed to post spell" });
  }
});
app.delete("/spells/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedSpell = await Spell.findByIdAndDelete(id);
    if (!deletedSpell) {
      return res.status(404).json({ error: "Spell not found" });
    }
    res.json({ message: "Entry successfully deleted", spell: deletedSpell });
  } catch (error) {
    res.status(500).send({ error: "Failed to delete spell" });
  }
});
app.put("/spells/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;
    const updatedSpell = await Spell.findByIdAndUpdate(id, updatedData, {
      new: true,
    });
    if (!updatedSpell) {
      return res.status(404).json({ error: "Spell not found" });
    }
    res.json({ message: "Entry successfully updated", spell: updatedSpell });
  } catch (error) {
    res.status(500).send({ error: "Failed to update spell" });
  }
});

app.listen(3000, () =>
  console.log("Server is running on http//:localhost:3000")
);
