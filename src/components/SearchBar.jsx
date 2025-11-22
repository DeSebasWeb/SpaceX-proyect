import { Form, Row, Col, InputGroup } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';

const SearchBar = ({
  searchTerm,
  onSearchChange,
  yearFilter,
  onYearChange,
  statusFilter,
  onStatusChange,
  availableYears = []
}) => {
  return (
    <div className="search-bar-container mb-4 p-3 rounded">
      <Row className="g-3">
        <Col md={4}>
          <InputGroup>
            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Buscar por nombre..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={4}>
          <Form.Select
            value={yearFilter}
            onChange={(e) => onYearChange(e.target.value)}
          >
            <option value="">Todos los años</option>
            {availableYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={4}>
          <Form.Select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="success">Exitosos</option>
            <option value="failure">Fallidos</option>
            <option value="upcoming">Próximos</option>
          </Form.Select>
        </Col>
      </Row>
    </div>
  );
};

export default SearchBar;
