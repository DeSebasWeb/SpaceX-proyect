import { useState, useEffect } from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import { getCountdown } from '../services/utils';

const CountdownTimer = ({ targetDate, launchName }) => {
  const [countdown, setCountdown] = useState(getCountdown(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      const newCountdown = getCountdown(targetDate);
      setCountdown(newCountdown);

      if (newCountdown && newCountdown.total <= 0) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!countdown || countdown.total <= 0) {
    return (
      <Card className="countdown-card text-center bg-dark text-light mb-4">
        <Card.Body>
          <h5>Lanzamiento Completado</h5>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="countdown-card text-center bg-dark text-light mb-4">
      <Card.Body>
        <h5 className="mb-3">{launchName}</h5>
        <Row className="g-3">
          <Col xs={3}>
            <div className="countdown-unit">
              <div className="countdown-value">{countdown.days}</div>
              <div className="countdown-label">Días</div>
            </div>
          </Col>
          <Col xs={3}>
            <div className="countdown-unit">
              <div className="countdown-value">{countdown.hours}</div>
              <div className="countdown-label">Horas</div>
            </div>
          </Col>
          <Col xs={3}>
            <div className="countdown-unit">
              <div className="countdown-value">{countdown.minutes}</div>
              <div className="countdown-label">Minutos</div>
            </div>
          </Col>
          <Col xs={3}>
            <div className="countdown-unit">
              <div className="countdown-value">{countdown.seconds}</div>
              <div className="countdown-label">Segundos</div>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default CountdownTimer;
