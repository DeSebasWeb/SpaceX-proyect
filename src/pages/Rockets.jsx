import { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { spacexApi } from '../services/spacexApi';
import LoadingSpinner from '../components/LoadingSpinner';
import RocketCard from '../components/RocketCard';

const Rockets = () => {
  const [rockets, setRockets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRockets = async () => {
      try {
        setLoading(true);
        const data = await spacexApi.getRockets();
        setRockets(data);
        setError(null);
      } catch (err) {
        setError('Error al cargar los cohetes. Por favor, intenta de nuevo.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRockets();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Cargando cohetes..." />;
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="hero-section text-center mb-5">
        <h1 className="display-4 text-light mb-3">
          Cohetes SpaceX
        </h1>
        <p className="lead text-muted">
          Conoce la flota de cohetes de SpaceX
        </p>
      </div>

      <Row xs={1} md={2} lg={3} className="g-4">
        {rockets.map((rocket) => (
          <Col key={rocket.id}>
            <RocketCard rocket={rocket} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Rockets;
