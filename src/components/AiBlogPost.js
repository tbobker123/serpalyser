import { React, useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Container, Row, Col, Table } from 'react-bootstrap';
import dynamic from 'next/dynamic'
import { useQuill } from 'react-quilljs';
import 'quill/dist/quill.snow.css'; 


function AiBlogPost({keyword}){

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

  function countWords(){
    const element = document.getElementById('content');
    if (!element) {
      console.error('Element with ID "content" not found.');
      return;
    }

    const text = element.textContent || element.innerText;
    const words = text.trim().split(/\s+/);

    return words;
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




export default AiBlogPost;