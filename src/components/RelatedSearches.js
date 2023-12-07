import { React } from 'react';
import Link from 'next/link';
import { Container, Row, Col } from 'react-bootstrap';


const RelatedSearches = ({ relatedSearches }) => (
  <Container>
    <div>
      <h2>Related Searches</h2>
      {relatedSearches && relatedSearches.length > 0 ? (
        relatedSearches.map((searches, index) => (
          <Row key={index}>
            <Col xs={12} className="p-2">
              <Link
                target="_blank"
                href={`https://online.seranking.com/research.keywords.html/?keyword=${searches.query}&ga=1729244`}
                className="link"
              >
                {searches.query}
              </Link>
            </Col>
          </Row>
        ))
      ) : (
        <p>No related searches found.</p>
      )}
    </div>
</Container>
);

export default RelatedSearches;
