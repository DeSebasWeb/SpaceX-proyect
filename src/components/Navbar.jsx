import { Navbar as BootstrapNavbar, Container, Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { FaRocket } from 'react-icons/fa';

const Navbar = () => {
  const location = useLocation();

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="navbar-custom mb-4" sticky="top">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FaRocket className="me-2" size={28} />
          <span className="fw-bold">SpaceX Tracker</span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link
              as={Link}
              to="/"
              active={location.pathname === '/'}
            >
              Inicio
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/upcoming"
              active={location.pathname === '/upcoming'}
            >
              Próximos Lanzamientos
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/rockets"
              active={location.pathname === '/rockets'}
            >
              Cohetes
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
