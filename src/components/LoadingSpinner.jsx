import { Spinner, Container } from 'react-bootstrap';

const LoadingSpinner = ({ message = 'Cargando...' }) => {
  return (
    <Container className="text-center py-5">
      <Spinner animation="border" role="status" variant="light" className="mb-3">
        <span className="visually-hidden">Cargando...</span>
      </Spinner>
      <p className="text-light">{message}</p>
    </Container>
  );
};

export default LoadingSpinner;
