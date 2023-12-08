import { React, useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/router';
//import AiBlogPost from '@/components/AiBlogPost';
import { Container, Row, Col, Nav, Tab } from 'react-bootstrap';
import Hero from '@/components/Hero';
import Navigation from '@/components/Nav';


function AiContent() {
  const router = useRouter();
  const [keyword, setKeyword] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <>
    <main className="container-fluid justify-content-center p-0 m-0 h-100">

    <Navigation />

    <div className="container mt-4 p-3 h-100">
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
      {isSubmitted ? (
         <Container fluid>
         <Row>
           <Col sm={12}>
            <AiBlogPost keyword={keyword} />
          </Col>
        </Row>
        </Container>

      ) : (
        <p>Enter a keyword and click Submit to generate blog post.</p>
      )}
    </div>
    </main>
    <footer className="py-5 bg-dark pt-3 pb-3 mt-5">
    <div className="container px-4">
      <p className="m-0 text-center text-white">
        Serpalyser © 2023 a &nbsp;
        <a href="https://flipsnap.net" title="Digital Marketing Blog">Flipsnap</a> Tool
      </p>
    </div>
  </footer>
  </>
  );
}

const AiBlogPost = ({keyword}) => {

  const [blogPostTitle, setBlogPostTitle] = useState('');
  const [blogPost, setBlogPost] = useState('');
  const [keywords, setKeywords] = useState('');

  const textElementRef = useRef(null);

  const copyToClipboard = () => {
    const textToCopy = blogPost

    // Create a new textarea element to hold the text temporarily
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = textToCopy;

    // Append the textarea to the document
    document.body.appendChild(tempTextArea);

    // Select and copy the text
    tempTextArea.select();
    document.execCommand('copy');

    // Remove the temporary textarea
    document.body.removeChild(tempTextArea);

    // Optionally, you can provide user feedback (e.g., a message) here
    alert('Text copied to clipboard');
  };


  const generateBlog = async () => {

    setBlogPost('....generating');

    try {
      const res = await fetch(`/api/bloggenerator?keyword=${encodeURIComponent(keyword)}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (res.status === 200) {
        const data = await res.json();
        setBlogPost(data.html)
        setBlogPostTitle(data.title);
        setKeywords(data.keywords);
        console.log(data.title);
      } else {
        const errorData = await res.json();
        alert(errorData.error);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    generateBlog();
  }, []); 

  return (
    <>
      <button onClick={copyToClipboard}>Copy to Clipboard</button>

 
      <h2>{blogPostTitle.toString()}</h2>
      <h3>Keywords:</h3>
      <p>{keywords}</p>
      

      <div
        ref={textElementRef}
        id="content"
        style={{ width: '80%', height: 'auto', marginTop: '20px'}}
        dangerouslySetInnerHTML={{ __html: blogPost }}
      />
    
    </>
    
  );
}

export default AiContent;
