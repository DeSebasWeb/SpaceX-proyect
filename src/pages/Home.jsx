import { useState, useEffect } from 'react';
import { Container, Alert } from 'react-bootstrap';
import { spacexApi } from '../services/spacexApi';
import { filterLaunches, getUniqueYears, calculateStats } from '../services/utils';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchBar from '../components/SearchBar';
import LaunchList from '../components/LaunchList';
import StatsSection from '../components/StatsSection';

const Home = () => {
  const [launches, setLaunches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const fetchLaunches = async () => {
      try {
        setLoading(true);
        const data = await spacexApi.getAllLaunches();
        // Ordenar por fecha más reciente primero
        const sortedData = data.sort((a, b) =>
          new Date(b.date_utc) - new Date(a.date_utc)
        );
        setLaunches(sortedData);
        setError(null);
      } catch (err) {
        setError('Error al cargar los lanzamientos. Por favor, intenta de nuevo.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLaunches();
  }, []);

  const filteredLaunches = filterLaunches(launches, searchTerm, yearFilter, statusFilter);
  const availableYears = getUniqueYears(launches);
  const stats = calculateStats(launches);

  if (loading) {
    return <LoadingSpinner message="Cargando lanzamientos..." />;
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
          Lanzamientos de SpaceX
        </h1>
        <p className="lead text-muted">
          Explora la historia completa de los lanzamientos de SpaceX
        </p>
      </div>

      <StatsSection stats={stats} />

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        yearFilter={yearFilter}
        onYearChange={setYearFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        availableYears={availableYears}
      />

      <LaunchList
        launches={filteredLaunches}
        emptyMessage="No se encontraron lanzamientos con los filtros seleccionados"
      />
    </Container>
  );
};

export default Home;
