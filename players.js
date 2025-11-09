// players.js
// This file exports an array of player objects used by the app.
// Each object represents a football player and contains the following fields:
// - id: unique identifier (used as React key)
// - name: displayed player name
// - position: player position (Forward, Midfielder, Defender, Goalkeeper)
// - club: player's current club
// - nationality: country
// - age: integer
// - rating: integer overall rating
// - photo: path to the player's image (relative to public/)
// Keep ids stable; React relies on keys for efficient rendering.
const players = [
  {
    id: 1,
    name: "Montassar Talbi",
    position: "Defender",
    club: "FC Lorient",
    nationality: "Tunisia",
    age: 26,
    rating: 80,
    photo: "/images/montassar.jpg"
  },
  {
    id: 2,
    name: "Elyes Skhiri",
    position: "Midfielder",
    club: "Eintracht Frankfurt",
    nationality: "Tunisia",
    age: 29,
    rating: 82,
    photo: "/images/elyes.jpg"
  },
  {
    id: 3,
    name: "Youssef Msakni",
    position: "Forward",
    club: "Al Arabi SC",
    nationality: "Tunisia",
    age: 34,
    rating: 78,
    photo: "/images/youssef.jpg"
  },
  {
    id: 4,
    name: "Aïssa Laïdouni",
    position: "Midfielder",
    club: "Union Berlin",
    nationality: "Tunisia",
    age: 28,
    rating: 81,
    photo: "/images/aissa.jpg"
  }
];

export default players;
