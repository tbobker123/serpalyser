import { React } from 'react';
import Link from 'next/link';
import { Container, Row, Col, Table } from 'react-bootstrap';

const AiKeywords = ({ AiKeywords }) => (
    <Container>
      <div>
        <h2>AI Generated</h2>
        <Row>
          {Array.isArray(AiKeywords) && AiKeywords.length > 0 ? (
            AiKeywords.map((phrase, index) => (
              <Col xs={12} md={6} lg={3} className="p-2" key={index}>
                <Link
                  target="_blank"
                  href={`https://online.seranking.com/research.keywords.html/?keyword=${phrase}&ga=1729244`}
                  className="link"
                >
                  {phrase}
                </Link>
              </Col>
            ))
          ) : (
            <Col xs={12} className="p-2">
              <p>No AI keywords generated</p>
            </Col>
          )}
        </Row>
      </div>
    </Container>
);

export default AiKeywords;
