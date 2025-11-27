import { Card, ListGroup, Badge } from 'react-bootstrap';
import { FaRocket, FaWeightHanging, FaDollarSign, FaCheckCircle } from 'react-icons/fa';
import imagenPredeterminada from '../assets/img/imagen_predeterminada.jpg';

const RocketCard = ({ rocket }) => {
  // Verificar si hay imágenes disponibles en la API
  const imagenRocket = rocket.flickr_images?.[0] || null;
  const imagenSrc = imagenRocket || imagenPredeterminada;

  return (
    <Card className="rocket-card h-100 bg-dark text-light">
      <div className="rocket-img-wrapper">
        <Card.Img
          variant="top"
          src={imagenSrc}
          alt={rocket.name}
          className="rocket-card-img"
          onError={(e) => {
            // Fallback adicional por si la imagen de la API falla al cargar
            e.target.src = imagenPredeterminada;
          }}
        />
        {rocket.active && (
          <Badge bg="success" className="position-absolute top-0 end-0 m-2">
            <FaCheckCircle className="me-1" />
            Activo
          </Badge>
        )}
      </div>
      <Card.Body>
        <Card.Title className="d-flex align-items-center mb-3">
          <FaRocket className="me-2" />
          {rocket.name}
        </Card.Title>
        <Card.Text className="text-muted mb-3">
          {rocket.description}
        </Card.Text>
        <ListGroup variant="flush" className="bg-transparent">
          <ListGroup.Item className="bg-transparent text-light border-secondary d-flex justify-content-between">
            <span><FaWeightHanging className="me-2" />Masa:</span>
            <strong>{rocket.mass?.kg.toLocaleString()} kg</strong>
          </ListGroup.Item>
          <ListGroup.Item className="bg-transparent text-light border-secondary d-flex justify-content-between">
            <span>Altura:</span>
            <strong>{rocket.height?.meters} m</strong>
          </ListGroup.Item>
          <ListGroup.Item className="bg-transparent text-light border-secondary d-flex justify-content-between">
            <span>Diámetro:</span>
            <strong>{rocket.diameter?.meters} m</strong>
          </ListGroup.Item>
          <ListGroup.Item className="bg-transparent text-light border-secondary d-flex justify-content-between">
            <span><FaDollarSign className="me-2" />Costo por lanzamiento:</span>
            <strong>${(rocket.cost_per_launch / 1000000).toFixed(1)}M</strong>
          </ListGroup.Item>
          <ListGroup.Item className="bg-transparent text-light border-secondary d-flex justify-content-between">
            <span>Tasa de éxito:</span>
            <strong>{rocket.success_rate_pct}%</strong>
          </ListGroup.Item>
          <ListGroup.Item className="bg-transparent text-light border-secondary d-flex justify-content-between">
            <span>Primer vuelo:</span>
            <strong>{rocket.first_flight}</strong>
          </ListGroup.Item>
        </ListGroup>
      </Card.Body>
      {rocket.wikipedia && (
        <Card.Footer className="bg-transparent border-secondary">
          <a
            href={rocket.wikipedia}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light btn-sm w-100"
          >
            Más información
          </a>
        </Card.Footer>
      )}
    </Card>
  );
};

export default RocketCard;
