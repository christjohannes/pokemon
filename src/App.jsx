import { useState } from 'react';
import './App.css';
import Card from "./Card.jsx";

const pokemons = [
  { id: 1, name: "Bulbasaur", type: "Grass", hp: 45, attack: 49 },
  { id: 4, name: "Charmander", type: "Fire", hp: 39, attack: 52 },
  { id: 7, name: "Squirtle", type: "Water", hp: 44, attack: 48 },
  { id: 25, name: "Pikachu", type: "Electric", hp: 35, attack: 55 },
  { id: 6, name: "Charizard", type: "Fire", hp: 78, attack: 84 },
  { id: 9, name: "Blastoise", type: "Water", hp: 79, attack: 83 },
  { id: 3, name: "Venusaur", type: "Grass", hp: 80, attack: 82 },
  { id: 150, name: "Mewtwo", type: "Psychic", hp: 106, attack: 110 },
  { id: 39, name: "Jigglypuff", type: "Normal", hp: 115, attack: 45 },
  { id: 143, name: "Snorlax", type: "Normal", hp: 160, attack: 110 },
  { id: 94, name: "Gengar", type: "Ghost", hp: 60, attack: 65 },
  { id: 131, name: "Lapras", type: "Water", hp: 130, attack: 85 },
  { id: 133, name: "Eevee", type: "Normal", hp: 55, attack: 55 },
  { id: 149, name: "Dragonite", type: "Dragon", hp: 91, attack: 134 },
  { id: 59, name: "Arcanine", type: "Fire", hp: 90, attack: 110 },
  { id: 65, name: "Alakazam", type: "Psychic", hp: 55, attack: 50 },
  { id: 68, name: "Machamp", type: "Fighting", hp: 90, attack: 130 },
  { id: 76, name: "Golem", type: "Rock", hp: 80, attack: 120 },
  { id: 130, name: "Gyarados", type: "Water", hp: 95, attack: 125 },
  { id: 148, name: "Dragonair", type: "Dragon", hp: 61, attack: 84 },
];

function App() {
  const [selectedType, setSelectedType] = useState("All");
  const [favorites, setFavorites] = useState(new Set());
  const [showFavorites, setShowFavorites] = useState(false);

  const types = ["All", ...Array.from(new Set(pokemons.map(p => p.type)))];

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const filteredPokemons = pokemons
    .filter(p => selectedType === "All" || p.type === selectedType)
    .filter(p => !showFavorites || favorites.has(p.id));

  return (
    <div>
      <div className="buttons" style={{ marginBottom: 16 }}>
        {types.map(type => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            style={{
              marginRight: 4,
              marginBottom: 4,
              padding: "6px 12px 8px 12px",
              backgroundColor: selectedType === type ? "steelblue" : "#f2f2f2",
              color: selectedType === type ? "white" : "steelblue",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            {type}
          </button>
        ))}
        <button
          onClick={() => setShowFavorites(s => !s)}
          style={{
            marginRight: 4,
            marginBottom: 4,
            padding: "6px 12px 8px 12px",
            backgroundColor: showFavorites ? "#FFD700" : "#f2f2f2",
            color: showFavorites ? "white" : "#FFD700",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          ★ Favorites
        </button>
      </div>

      <div className="grid">
        {filteredPokemons.map((pokemon) => (
          <Card
            key={pokemon.id}
            id={pokemon.id}
            text={pokemon.name}
            attack={pokemon.attack}
            type={pokemon.type}
            hp={pokemon.hp}
            size={120}
            starred={favorites.has(pokemon.id)}
            onStar={() => toggleFavorite(pokemon.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;