import express from "express";
import axios from "axios";

const app = express();
const port = 5001;

app.use(express.static("public"));
app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Pokémon Search
app.get("/pokemon", async (req, res) => {

    const pokemon = req.query.pokemon.toLowerCase();

    try {

        const response = await axios.get(
            `https://pokeapi.co/api/v2/pokemon/${pokemon}`
        );

        res.render("result", {
            pokemon: response.data
        });

    } catch (error) {

        console.log(error.message);

        res.send("❌ Pokémon Not Found");

    }

});

app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
});