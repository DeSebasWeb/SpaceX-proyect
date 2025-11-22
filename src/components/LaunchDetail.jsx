import { Modal, Badge, Row, Col, ListGroup, Button } from 'react-bootstrap';
import { formatDate, getLaunchStatus, getYouTubeId } from '../services/utils';
import { FaRocket, FaCalendarAlt, FaMapMarkerAlt, FaYoutube, FaWikipediaW, FaNewspaper } from 'react-icons/fa';

const LaunchDetail = ({ launch, show, onHide }) => {
  if (!launch) return null;

  const status = getLaunchStatus(launch.success, launch.upcoming);
  const youtubeId = getYouTubeId(launch.links?.webcast);

  return (
    <Modal show={show} onHide={onHide} size="lg" centered className="launch-detail-modal">
      <Modal.Header closeButton closeVariant="white" className="bg-dark text-light border-secondary">
        <Modal.Title>
          <FaRocket className="me-2" />
          {launch.name}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="bg-dark text-light">
        <Row className="mb-4">
          <Col md={6}>
            <img
              src={launch.links?.patch?.large || launch.links?.patch?.small || 'https://via.placeholder.com/400x400?text=No+Image'}
              alt={launch.name}
              className="img-fluid rounded"
            />
          </Col>
          <Col md={6}>
            <ListGroup variant="flush" className="bg-transparent">
              <ListGroup.Item className="bg-transparent text-light border-secondary">
                <strong>Estado:</strong>
                <Badge bg={status.variant} className="ms-2">
                  {status.text}
                </Badge>
              </ListGroup.Item>
              <ListGroup.Item className="bg-transparent text-light border-secondary">
                <FaCalendarAlt className="me-2" />
                <strong>Fecha:</strong> {formatDate(launch.date_utc)}
              </ListGroup.Item>
              <ListGroup.Item className="bg-transparent text-light border-secondary">
                <strong>Vuelo #:</strong> {launch.flight_number}
              </ListGroup.Item>
              {launch.launchpad && (
                <ListGroup.Item className="bg-transparent text-light border-secondary">
                  <FaMapMarkerAlt className="me-2" />
                  <strong>Plataforma:</strong> {launch.launchpad}
                </ListGroup.Item>
              )}
            </ListGroup>
          </Col>
        </Row>

        {launch.details && (
          <div className="mb-4">
            <h5>Detalles</h5>
            <p className="text-muted">{launch.details}</p>
          </div>
        )}

        {youtubeId && (
          <div className="mb-4">
            <h5>Video del Lanzamiento</h5>
            <div className="ratio ratio-16x9">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title={launch.name}
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}

        <div className="d-flex gap-2 flex-wrap">
          {launch.links?.wikipedia && (
            <Button
              variant="outline-light"
              size="sm"
              href={launch.links.wikipedia}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWikipediaW className="me-2" />
              Wikipedia
            </Button>
          )}
          {launch.links?.article && (
            <Button
              variant="outline-light"
              size="sm"
              href={launch.links.article}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaNewspaper className="me-2" />
              Artículo
            </Button>
          )}
          {launch.links?.webcast && (
            <Button
              variant="outline-danger"
              size="sm"
              href={launch.links.webcast}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="me-2" />
              YouTube
            </Button>
          )}
        </div>
      </Modal.Body>
      <Modal.Footer className="bg-dark border-secondary">
        <Button variant="secondary" onClick={onHide}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default LaunchDetail;
