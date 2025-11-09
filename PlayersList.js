import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Player from './Player';
import players from './players';

// PlayersList renders the grid of players.
// It uses react-bootstrap's Container/Row/Col for a responsive layout.
const PlayersList = () => {
  return (
    <div id="players">
      {/* Section header for the players list */}
      <div className="players-header" style={{ margin: '1rem 0 0.5rem 0', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', margin: 0 }}>Nos Joueurs</h2>
        <p style={{ color: '#f6cfcf', marginTop: 6 }}>Cliquez sur une carte pour voir les détails</p>
      </div>

      {/* players-container holds the responsive grid */}
      <Container fluid className="players-container" style={{ padding: '1rem 0' }}>
        <Row className="justify-content-center">
          {/* Map over the players array and render a Player for each item.
              We spread the player object into the Player component so each
              property becomes an individual prop (e.g. name, position).
              The `key` prop is required by React to identify list items. */}
          {players.map((player) => (
            <Col key={player.id} xs={12} sm={6} md={4} lg={3} style={{ display: 'flex' }}>
              <Player {...player} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default PlayersList;
