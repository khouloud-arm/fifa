// Player.js
// This component renders a single player's card. It shows a photo, name,
// position, club and nationality. Clicking the card opens a modal with more
// details and actions (add to favorites, view profile).
import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

// Composant Player - design sportif
function Player({ id, name, position, club, nationality, age, rating, photo }) {
  // Inline styles are used for quick prototyping. In a larger app you'd
  // extract styles to CSS or CSS-in-JS to keep JSX cleaner.
  const cardStyle = {
    width: "100%",
    margin: "0.5rem 0.5rem",
    borderRadius: 12,
    overflow: "hidden",
    border: "none",
    background: "linear-gradient(180deg,#ffffff, #f6f9fc)",
    boxShadow: "0 6px 18px rgba(2,12,27,0.12)"
  };

  const titleStyle = {
    fontSize: "1.05rem",
    fontWeight: 700,
    margin: 0
  };

  const infoStyle = {
    fontSize: "0.9rem",
    color: "#233",
    lineHeight: 1.4
  };

  // The ratingStyle places a rounded badge on top-right of the image
  // to show the player's rating. It uses a red gradient to match the theme.
  const ratingStyle = {
    position: "absolute",
    right: 12,
    top: 12,
    background: "linear-gradient(90deg,#b30000,#ff4d4d)",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: 20,
    fontWeight: 700,
    boxShadow: "0 4px 10px rgba(0,0,0,0.12)"
  };

  // Local UI state:
  // - show: controls visibility of the details modal
  // - favorite: whether this player is marked as favorite in the UI
  const [show, setShow] = useState(false);
  const handleOpen = () => setShow(true);
  const handleClose = () => setShow(false);
  const [favorite, setFavorite] = useState(false);
  // toggleFavorite stops propagation so the parent Card's onClick doesn't open the modal
  const toggleFavorite = (e) => { e.stopPropagation(); setFavorite(!favorite); };

  // The Card is clickable (role=button) and opens the modal on click.
  // We render the photo (if present), the rating badge, and the content body.
  return (
    <>
    <Card style={cardStyle} className="player-card" onClick={handleOpen} role="button" aria-label={`Open ${name} details`}>
      {photo && (
        <div style={{ position: "relative" }} className="player-image-wrapper">
          <Card.Img
            variant="top"
            src={photo}
            alt={name}
            style={{ width: "100%", height: 'auto', maxHeight: 220, objectFit: "contain", background: '#f7f7f7' }}
          />
          <div style={ratingStyle}>{rating}</div>
          <div className="player-overlay">
            <button className="overlay-btn" aria-label={`Voir ${name}`}>Voir</button>
          </div>
        </div>
      )}

      <Card.Body>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            {/* Player name and position badge */}
            <h5 style={titleStyle}>{name}</h5>
            <Badge bg="danger" pill style={{ fontSize: '0.7rem' }}>{position}</Badge>
          </div>
          <div style={{ textAlign: "right" }}>
            {/* Club and nationality shown on the right side */}
            <div style={{ fontSize: "0.85rem", color: "#666" }}>{club}</div>
            <div style={{ fontSize: "0.75rem", color: "#888" }}>{nationality}</div>
          </div>
        </div>

        <hr />

        {/* Age is shown in the card body. ID is intentionally hidden from the UI. */}
        <div style={infoStyle}>
          <div>Âge : {age}</div>
        </div>
      </Card.Body>
    </Card>

    {/* Modal de détail du joueur */}
    <Modal
      show={show}
      onHide={handleClose}
      centered
      animation={true} // enable open/close animation provided by react-bootstrap
    >
      <Modal.Header closeButton>
        <Modal.Title>{name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* The modal shows a larger version of the photo and all details.
            Note: the ID is intentionally hidden from the UI but remains in the
            data model for internal use (keys, routing, etc.). */}
        {photo && (
          <img src={photo} alt={name} style={{ width: '100%', borderRadius: 8, marginBottom: 12 }} />
        )}
        <p><strong>Poste :</strong> {position}</p>
        <p><strong>Club :</strong> {club}</p>
        <p><strong>Nationalité :</strong> {nationality}</p>
        <p><strong>Âge :</strong> {age}</p>
        <p><strong>Note :</strong> {rating}</p>
      </Modal.Body>
      <Modal.Footer>
        {/* Favorite button toggles a local state; stopPropagation isn't needed here
            because the button is inside the modal, but we still guard toggleFavorite
            against click propagation when used elsewhere. */}
        <Button variant={favorite ? 'danger' : 'outline-danger'} onClick={toggleFavorite}>
          {favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </Button>
        {/* 'Voir le profil' is a placeholder link - adapt to actual routing if needed */}
        <Button variant="primary" href={`#profile-${id}`} onClick={(e)=>e.stopPropagation()}>
          Voir le profil
        </Button>
        <Button variant="secondary" onClick={handleClose}>Fermer</Button>
      </Modal.Footer>
    </Modal>
    </>
  );
}

Player.defaultProps = {
  id: 0,
  name: "Unknown Player",
  position: "Unknown",
  club: "Unknown",
  nationality: "Unknown",
  age: "N/A",
  rating: "N/A",
  photo: "https://via.placeholder.com/400x240.png?text=No+Image"
};

export default Player;
