import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.css';
import { useRouter } from 'next/router';
import Nav from '@/components/Nav';

const BlogEditor = () => {
  const [content, setContent] = useState('');
  const [outline, setOutline] = useState('');

  const generateOutline = async () => {
    try {
      const response = await axios.post('/api/generate-outline', { content });
      setOutline(response.data.outline);
    } catch (error) {
      console.error('Error generating outline:', error);
    }
  };

  return (
    <Container className="mt-4 p-3">
      <h2>Blog Editor</h2>
      <Row>
        <Col>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-control"
            placeholder="Start writing your blog post here..."
            rows={10}
          />
        </Col>
      </Row>
      <Row className="mt-3">
        <Col>
          <Button onClick={generateOutline} variant="primary">
            Generate Outline
          </Button>
        </Col>
      </Row>
      {outline && (
        <Row className="mt-3">
          <Col>
            <h3>Outline:</h3>
            <ul>
              {outline.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </Col>
        </Row>
      )}
    </Container>
  );
};

const App = () => {
  return (
    <>
      <main className="container-fluid justify-content-center p-0 m-0">
        <Nav />
        <BlogEditor />
      </main>
      <footer className="mt-4 text-center p-5">
        &copy; Serpalyser.com 2023 - FlipSnap, DomainGenerator
      </footer>
    </>
  );
};

export default App;
