import "./App.css";
import { useState, useEffect } from "react";
import GameContainer from "./components/gameContainer";
import ScoreDisplay from "./components/ScoreDisplay";

function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [pokemonList, setPokemonList] = useState([]);

  useEffect(() => {
    const fetchPokemon = async () => {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=10",
      );
      const data = await response.json();
      const pokemonData = await Promise.all(
        data.results.map(async (ind) => {
          const response = await fetch(ind.url);
          const responseObject = await response.json();
          const image = responseObject.sprites.front_default;
          const id = responseObject.id;
          return { name: ind.name, image: image, id: id };
        }),
      );

      setPokemonList(pokemonData);
    };

    fetchPokemon();
  }, []);

  return (
    <>
      <ScoreDisplay score={score} highScore={highScore} />
      <GameContainer
        score={score}
        highScore={highScore}
        setScore={setScore}
        setHighScore={setHighScore}
        gameList={pokemonList}
      />
    </>
  );
}

export default App;
