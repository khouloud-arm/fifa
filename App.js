// App.js
// Root component for the application. It sets up the top-level layout
// and renders the `PlayersList` component which contains the player cards.
import React from 'react';
import './App.css';
// Bootstrap CSS is imported to style react-bootstrap components (Navbar, Buttons, etc.)
import 'bootstrap/dist/css/bootstrap.min.css';
// react-bootstrap components used for a responsive navbar
import { Navbar, Container, Nav } from 'react-bootstrap';
// The list of players (cards) is rendered by this component
import PlayersList from './PlayersList';

function App() {
  // The Navbar provides a compact header with brand and navigation links.
  // The PlayersList component is placed inside a centered Container.
  return (
    <div className="App">
      <Navbar variant="dark" expand="lg" className="app-navbar">
        <Container>
          {/* Brand: simple logo circle + text */}
          <Navbar.Brand href="#home" className="brand">
            <span className="brand-logo" aria-hidden>★</span>
            <span className="brand-text">FIFA Tunisie</span>
          </Navbar.Brand>

          {/* Navbar toggler for small screens */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              {/* Links are purely presentational in this demo */}
              <Nav.Link href="#players">Joueurs</Nav.Link>
              <Nav.Link href="#about">À propos</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main>
        {/* page-container centers page content and contains the players grid */}
        <Container className="page-container">
          <PlayersList />
        </Container>
      </main>
    </div>
  );
}

export default App;
