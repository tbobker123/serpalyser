import { Configuration, OpenAIApi } from 'openai';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import AiBlogPost from '@/components/AiBlogPost';
import { Container, Row, Col, Nav, Tab } from 'react-bootstrap';

const configuration = new Configuration({
  apiKey: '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',
});
const openai = new OpenAIApi(configuration);

function AiImage() {
  const router = useRouter();
  const [keyword, setKeyword] = useState('');
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      
      const result = await openai.createImage({
        prompt: `${keyword}`,
        n: 1,
        size: '1024x1024',
      });
      setResponse(result.data.data[0].url);
      
    } catch (error) {
      console.error('Error fetching image:', error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Keyword:
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </label>
        <button type="submit">Submit</button>
      </form>
      {response !== null ? (
         <Container fluid>
         <Row>
           <Col sm={12}>
            <img src={response} />
          </Col>
        </Row>
        </Container>

      ) : (
        <p>Enter a keyword and click Submit to generate an image.</p>
      )}
    </div>
  );
}

export default AiImage;
