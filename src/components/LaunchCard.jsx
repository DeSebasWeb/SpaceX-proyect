import { Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { formatShortDate, getLaunchStatus } from '../services/utils';
import { FaRocket, FaCalendarAlt } from 'react-icons/fa';
import imagenPredeterminada from '../assets/img/imagen_predeterminada.jpg';

const LaunchCard = ({ launch }) => {
  const navigate = useNavigate();
  const status = getLaunchStatus(launch.success, launch.upcoming);

  const handleClick = () => {
    navigate(`/launch/${launch.id}`);
  };

  // Verificar si hay imagen disponible en la API
  const imagenLaunch = launch.links?.patch?.small || launch.links?.patch?.large || null;
  const imagenSrc = imagenLaunch || imagenPredeterminada;

  return (
    <Card
      className="launch-card h-100"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-img-wrapper">
        <Card.Img
          variant="top"
          src={imagenSrc}
          alt={launch.name}
          className="launch-card-img"
          onError={(e) => {
            // Fallback adicional por si la imagen de la API falla al cargar
            e.target.src = imagenPredeterminada;
          }}
        />
        <Badge
          bg={status.variant}
          className="position-absolute top-0 end-0 m-2"
        >
          {status.text}
        </Badge>
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="text-light mb-3">
          <FaRocket className="me-2" />
          {launch.name}
        </Card.Title>
        <Card.Text className="text-muted mb-2">
          <FaCalendarAlt className="me-2" />
          {formatShortDate(launch.date_utc)}
        </Card.Text>
        {launch.details && (
          <Card.Text className="text-light small flex-grow-1">
            {launch.details.length > 120
              ? `${launch.details.substring(0, 120)}...`
              : launch.details}
          </Card.Text>
        )}
        <div className="mt-auto">
          <small className="text-muted">
            Vuelo #{launch.flight_number}
          </small>
        </div>
      </Card.Body>
    </Card>
  );
};

export default LaunchCard;
