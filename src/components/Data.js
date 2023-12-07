import React, { useState } from 'react';
import { Container, Row, Col, Nav, Tab } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.css';

import OrganicResults from '@/components/OrganicResults';
import RelatedQuestions from '@/components/RelatedQuestions';
import Keywords from '@/components/Keywords';
import RelatedSearches from '@/components/RelatedSearches';
import NlpKeywords from './NlpKeywords';
import AiKeywords from '@/components/AiKeywords';
import AiBlogPost from '@/components/AiBlogPost';
import Image from 'next/image';
import { Button } from 'react-bootstrap';
import * as Icon from 'react-bootstrap-icons';

const Sidebar = ({apiResponse }) => {
  const [activeTab, setActiveTab] = useState('tab3');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <Container fluid>
      <Row>
        <Col sm={2}>
          <Nav variant="pills" className="flex-column">
            <Nav.Item>
              <Nav.Link
                eventKey="tab3"
                active={activeTab === 'tab3'}
                onClick={() => handleTabChange('tab3')}
              >
                Competitors
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                eventKey="tab1"
                active={activeTab === 'tab1'}
                onClick={() => handleTabChange('tab1')}
              >
                Keywords
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                eventKey="tab2"
                active={activeTab === 'tab2'}
                onClick={() => handleTabChange('tab2')}
              >
                Related Questions
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link
                eventKey="tab4"
                active={activeTab === 'tab4'}
                onClick={() => handleTabChange('tab4')}
              >
                AI Generated Blog Post
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </Col>
        <Col sm={10}>
          <Tab.Content>
            <Tab.Pane eventKey="tab1" className={activeTab === 'tab1' ? 'show active' : ''}>
              <div style={{margin: '20px'}}></div>
              <AiKeywords AiKeywords={apiResponse.aikeywords} />
              <div style={{margin: '20px'}}></div>
              <NlpKeywords NlpKeywords={apiResponse.keywords} />
            <div style={{marginTop: '20px' }}>
              <RelatedSearches relatedSearches={apiResponse.related_searches} />
            </div>
            </Tab.Pane>
            <Tab.Pane eventKey="tab2" className={activeTab === 'tab2' ? 'show active' : ''}>
              <RelatedQuestions relatedQuestions={apiResponse.related_questions} />  
            </Tab.Pane>
            <Tab.Pane eventKey="tab3" className={activeTab === 'tab3' ? 'show active' : ''}>
              <OrganicResults organicResults={apiResponse.organic_results} />
            </Tab.Pane>
            <Tab.Pane eventKey="tab4" className={activeTab === 'tab4' ? 'show active' : ''}>
              <AiBlogPost keyword={apiResponse.search_parameters.q} />
            </Tab.Pane>
          </Tab.Content>
        </Col>
      </Row>
    </Container>
  );
};

const App = ({apiResponse }) => {

  return (
    <div className="App">

        <div className="h1 display-1 fw-bold text-center">{apiResponse.search_parameters.q}</div>
        <div className="table-responsive m-auto">
        <table className="sm:container m-auto text-center">
          <thead>
            <tr>
              <th className="border border-gray-500 p-2">Average Word Count</th>
              <th className="border border-gray-500 p-2">Median Word Count</th>
              <th className="border border-gray-500 p-2">Country</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-500 p-2">
                {apiResponse && apiResponse.recommended && apiResponse.recommended.average !== undefined ? (
                  apiResponse.recommended.average
                ) : (
                  Error
                )}
              </td>
              <td className="border border-gray-500 p-2">
                {apiResponse && apiResponse.recommended && apiResponse.recommended.median !== undefined ? (
                  apiResponse.recommended.median
                ) : (
                  Error
                )}
              </td>
              <td className="border border-gray-500 p-2">
                {apiResponse.search_parameters.gl.toUpperCase()}
              </td>
            </tr>
          </tbody>
        </table>
        </div>
        <Sidebar apiResponse={apiResponse} />
    </div>
  );
};

export default App;
