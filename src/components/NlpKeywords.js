import { React } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';

const NlpKeywords = ({ NlpKeywords }) => (
  <Container>
  <div>
    <h2>NLP Keywords</h2>
    {NlpKeywords.length > 0 ? (
      <Row>
        {NlpKeywords.map((phrase, index) => (
          <Col xs={12} md={6} lg={3} className="p-2" key={index}>
            <Link
              target="_blank"
              href={`https://online.seranking.com/research.keywords.html/?keyword=${phrase}&ga=1729244`}
              className="link"
            >
              {phrase}
            </Link>
          </Col>
        ))}
      </Row>
    ) : (
      <Row>
        <Col xs={12} className="p-2">
          No NLP keywords generated
        </Col>
      </Row>
    )}
  </div>
</Container>
);

export default NlpKeywords;
