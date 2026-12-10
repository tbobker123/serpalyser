import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Keywords = ({ keywords }) => (
<Container>
  <div>
      <h2 className="text-left mt-4">NLP Keywords</h2>
      {keywords.error ? (
        <div>{keywords.error}</div>
      ) : (
        <Row>
          {keywords.map((keyword, index) => (
            <Col xs={12} md={6} lg={4} className="p-2" key={index}>
              {keyword.keyword}
            </Col>
          ))}
        </Row>
      )}
      </div>
    </Container>
);

export default Keywords;
