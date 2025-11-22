import { Row, Col, Card } from 'react-bootstrap';
import { FaRocket, FaCheckCircle, FaTimesCircle, FaClock, FaChartLine } from 'react-icons/fa';

const StatsSection = ({ stats }) => {
  if (!stats) return null;

  const statCards = [
    {
      title: 'Total Lanzamientos',
      value: stats.total,
      icon: FaRocket,
      variant: 'primary'
    },
    {
      title: 'Exitosos',
      value: stats.successful,
      icon: FaCheckCircle,
      variant: 'success'
    },
    {
      title: 'Fallidos',
      value: stats.failed,
      icon: FaTimesCircle,
      variant: 'danger'
    },
    {
      title: 'Próximos',
      value: stats.upcoming,
      icon: FaClock,
      variant: 'info'
    },
    {
      title: 'Tasa de Éxito',
      value: `${stats.successRate}%`,
      icon: FaChartLine,
      variant: 'warning'
    }
  ];

  return (
    <div className="stats-section mb-5">
      <h2 className="text-light mb-4 text-center">Estadísticas Generales</h2>
      <Row xs={1} md={3} lg={5} className="g-3">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Col key={index}>
              <Card className={`stat-card bg-dark text-light border-${stat.variant} h-100`}>
                <Card.Body className="text-center">
                  <Icon size={40} className={`text-${stat.variant} mb-3`} />
                  <h3 className="mb-2">{stat.value}</h3>
                  <p className="text-muted mb-0 small">{stat.title}</p>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};

export default StatsSection;
