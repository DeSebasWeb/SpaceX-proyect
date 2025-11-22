import { useState, useEffect } from 'react';
import { Container, Alert } from 'react-bootstrap';
import { spacexApi } from '../services/spacexApi';
import LoadingSpinner from '../components/LoadingSpinner';
import LaunchList from '../components/LaunchList';
import CountdownTimer from '../components/CountdownTimer';

const Upcoming = () => {
  const [launches, setLaunches] = useState([]);
  const [nextLaunch, setNextLaunch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUpcomingLaunches = async () => {
      try {
        setLoading(true);
        const [upcomingData, nextLaunchData] = await Promise.all([
          spacexApi.getUpcomingLaunches(),
          spacexApi.getNextLaunch()
        ]);

        // Ordenar por fecha más próxima primero
        const sortedData = upcomingData.sort((a, b) =>
          new Date(a.date_utc) - new Date(b.date_utc)
        );

        setLaunches(sortedData);
        setNextLaunch(nextLaunchData);
        setError(null);
      } catch (err) {
        setError('Error al cargar los próximos lanzamientos. Por favor, intenta de nuevo.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingLaunches();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Cargando próximos lanzamientos..." />;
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
          Próximos Lanzamientos
        </h1>
        <p className="lead text-muted">
          Cuenta regresiva para los próximos lanzamientos de SpaceX
        </p>
      </div>

      {nextLaunch && nextLaunch.date_utc && (
        <CountdownTimer
          targetDate={nextLaunch.date_utc}
          launchName={nextLaunch.name}
        />
      )}

      <LaunchList
        launches={launches}
        emptyMessage="No hay próximos lanzamientos programados en este momento"
      />
    </Container>
  );
};

export default Upcoming;
