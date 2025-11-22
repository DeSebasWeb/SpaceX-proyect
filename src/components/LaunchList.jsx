import { Row, Col, Alert } from 'react-bootstrap';
import LaunchCard from './LaunchCard';

const LaunchList = ({ launches, emptyMessage = 'No se encontraron lanzamientos' }) => {
  if (!launches || launches.length === 0) {
    return (
      <Alert variant="info" className="text-center">
        {emptyMessage}
      </Alert>
    );
  }

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {launches.map((launch) => (
        <Col key={launch.id}>
          <LaunchCard launch={launch} />
        </Col>
      ))}
    </Row>
  );
};

export default LaunchList;
