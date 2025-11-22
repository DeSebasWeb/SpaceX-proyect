import { Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { formatShortDate, getLaunchStatus } from '../services/utils';
import { FaRocket, FaCalendarAlt } from 'react-icons/fa';

const LaunchCard = ({ launch }) => {
  const navigate = useNavigate();
  const status = getLaunchStatus(launch.success, launch.upcoming);

  const handleClick = () => {
    navigate(`/launch/${launch.id}`);
  };

  return (
    <Card
      className="launch-card h-100"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-img-wrapper">
        <Card.Img
          variant="top"
          src={launch.links?.patch?.small || 'https://via.placeholder.com/300x200?text=No+Image'}
          alt={launch.name}
          className="launch-card-img"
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
