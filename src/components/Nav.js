import React from 'react';
import Logo from '@/components/Logo';
import { Navbar, Nav } from 'react-bootstrap';

const Navigation = (props) => (
  <Navbar bg="light" variant="light" expand="lg" className="p-3 text-dark" id="mainNav">
  <div className="container px-4">
    <Navbar.Brand href="/"><Logo /></Navbar.Brand>
    <Navbar.Toggle aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation" />
    <Navbar.Collapse id="navbarResponsive">
      <Nav className="ms-auto">
        <Nav.Link href="https://www.cloudways.com/en/?id=609069" className="fw-bold">Cloud Hosting</Nav.Link>
        <Nav.Link href="https://seranking.com/keyword-suggestion-tool.html?ga=1729244&source=link" className="fw-bold">Keyword Research</Nav.Link>
        <Nav.Link href="https://flipsnap.net/domain-name-generator/" className="fw-bold">Domain Names</Nav.Link>
        <Nav.Link href="https://flipsnap.net" className="fw-bold">Tech Blog</Nav.Link>
      </Nav>
    </Navbar.Collapse>
  </div>
</Navbar>
)

export default Navigation;