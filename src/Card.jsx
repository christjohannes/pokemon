import { useState } from "react";

const typeColors = {
  Grass: "#78C850",
  Fire: "#F08030",
  Water: "#6890F0",
  Electric: "#F8D030",
  Psychic: "#F85888",
  Normal: "#A8A878",
  Ghost: "#705898",
  Dragon: "#7038F8",
  Fighting: "#C03028",
  Rock: "#B8A038",
};

const Card = ({ size, text, id, attack, hp, type, starred, onStar }) => {
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size * 1.7,
        padding: 5,
        borderRadius: "8px",
        backgroundColor: "white",
        borderColor: "lightgray",
        borderWidth: "2px",
        borderStyle: "solid",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        color: "steelblue",
        fontWeight: "bold",
        gap: "8px",
      }}
    >
      <span
        onClick={onStar}
        style={{
          position: "absolute",
          top: 6,
          right: 8,
          fontSize: "14px",
          cursor: "pointer",
          color: starred ? "#FFD700" : "#ddd",
          lineHeight: 1,
        }}
      >
        ★
      </span>

      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={text}
        style={{ width: 70, height: 70 }}
      />

      <div>{text}</div>

      <span
        style={{
          backgroundColor: typeColors[type] ?? "#aaa",
          color: "white",
          fontSize: "12px",
          fontWeight: "bold",
          padding: "2px 8px",
          borderRadius: "999px",
        }}
      >
        {type}
      </span>

      <span style={{ color: "lightgray", fontSize: "12px", fontWeight: "bold", padding: "2px 8px", borderRadius: "999px" }}>
        attack: {attack}
      </span>

      <span style={{ color: "lightgray", fontSize: "12px", fontWeight: "bold", padding: "2px 8px", borderRadius: "999px" }}>
        hp: {hp}
      </span>
    </div>
  );
};

export default Card;