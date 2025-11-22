import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Button, Alert, Row, Col, Card, ListGroup, Badge } from 'react-bootstrap';
import { spacexApi } from '../services/spacexApi';
import { formatDate, getLaunchStatus, getYouTubeId } from '../services/utils';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaArrowLeft, FaRocket, FaCalendarAlt, FaMapMarkerAlt, FaYoutube, FaWikipediaW, FaNewspaper } from 'react-icons/fa';

const LaunchDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [launch, setLaunch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLaunchDetail = async () => {
      try {
        setLoading(true);
        const data = await spacexApi.getLaunchById(id);
        setLaunch(data);
        setError(null);
      } catch (err) {
        setError('Error al cargar los detalles del lanzamiento.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLaunchDetail();
  }, [id]);

  if (loading) {
    return <LoadingSpinner message="Cargando detalles del lanzamiento..." />;
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
        <Button variant="light" onClick={() => navigate(-1)}>
          <FaArrowLeft className="me-2" />
          Volver
        </Button>
      </Container>
    );
  }

  if (!launch) return null;

  const status = getLaunchStatus(launch.success, launch.upcoming);
  const youtubeId = getYouTubeId(launch.links?.webcast);

  return (
    <Container className="py-4">
      <Button variant="outline-light" className="mb-4" onClick={() => navigate(-1)}>
        <FaArrowLeft className="me-2" />
        Volver
      </Button>

      <div className="text-center mb-5">
        <h1 className="display-4 text-light mb-3">
          <FaRocket className="me-3" />
          {launch.name}
        </h1>
        <Badge bg={status.variant} className="fs-5">
          {status.text}
        </Badge>
      </div>

      <Row className="mb-4">
        <Col md={6} className="mb-4">
          <Card className="bg-dark text-light h-100">
            <Card.Img
              variant="top"
              src={launch.links?.patch?.large || launch.links?.patch?.small || 'https://via.placeholder.com/600x600?text=No+Image'}
              alt={launch.name}
              className="p-4"
            />
          </Card>
        </Col>
        <Col md={6}>
          <Card className="bg-dark text-light h-100">
            <Card.Header as="h5">Información del Lanzamiento</Card.Header>
            <ListGroup variant="flush" className="bg-transparent">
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
              {launch.rocket && (
                <ListGroup.Item className="bg-transparent text-light border-secondary">
                  <FaRocket className="me-2" />
                  <strong>Cohete ID:</strong> {launch.rocket}
                </ListGroup.Item>
              )}
            </ListGroup>
          </Card>
        </Col>
      </Row>

      {launch.details && (
        <Card className="bg-dark text-light mb-4">
          <Card.Header as="h5">Detalles</Card.Header>
          <Card.Body>
            <p className="text-muted mb-0">{launch.details}</p>
          </Card.Body>
        </Card>
      )}

      {youtubeId && (
        <Card className="bg-dark text-light mb-4">
          <Card.Header as="h5">Video del Lanzamiento</Card.Header>
          <Card.Body>
            <div className="ratio ratio-16x9">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title={launch.name}
                allowFullScreen
              ></iframe>
            </div>
          </Card.Body>
        </Card>
      )}

      {launch.links?.flickr?.original && launch.links.flickr.original.length > 0 && (
        <Card className="bg-dark text-light mb-4">
          <Card.Header as="h5">Galería de Imágenes</Card.Header>
          <Card.Body>
            <Row xs={1} md={2} lg={3} className="g-3">
              {launch.links.flickr.original.map((image, index) => (
                <Col key={index}>
                  <img
                    src={image}
                    alt={`${launch.name} ${index + 1}`}
                    className="img-fluid rounded"
                  />
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>
      )}

      <div className="d-flex gap-2 flex-wrap">
        {launch.links?.wikipedia && (
          <Button
            variant="outline-light"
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
            href={launch.links.webcast}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaYoutube className="me-2" />
            Ver en YouTube
          </Button>
        )}
      </div>
    </Container>
  );
};

export default LaunchDetailPage;
