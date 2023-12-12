import { React, useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Container, Row, Col, Table } from 'react-bootstrap';
import dynamic from 'next/dynamic'
import { useQuill } from 'react-quilljs';
import 'quill/dist/quill.snow.css'; 
import { LocaleRouteNormalizer } from 'next/dist/server/future/normalizers/locale-route-normalizer';


function AiBlogPost({keyword}){

  const [blogPostTitle, setBlogPostTitle] = useState('');
  const [blogPost, setBlogPost] = useState('');
  const [keywords, setKeywords] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [message, setMessage] = useState('');

  const textElementRef = useRef(null);
  const inputRef = useRef(null);


  useEffect(() => {
    // Check if the keyword prop was passed
    if (keyword === undefined) {
      setIsCustom(true);
    }
  }, [keyword]);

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

  async function ApiRequestForBlogPost(keyword){
    setBlogPost(`Generating blog post about ${keyword}`);
    setBlogPostTitle('');
    setKeywords('');

    const res = await fetch(`/api/bloggenerator?keyword=${keyword}`, {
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
  }

  const generateBlog = async () => {

    try {
      // is this the standalone blog post generator page
      if (inputRef.current){
        if(inputRef.current.value) {
          const keywordToGenerateBlogPost = inputRef.current.value;
          ApiRequestForBlogPost(keywordToGenerateBlogPost);
        } else {
          setMessage("Enter a keyword to generate a blog post");
        }
      } else {
        // must be auto generate and the keyword is sent via prop
        const keywordToGenerateBlogPost = encodeURIComponent(keyword);
        ApiRequestForBlogPost(keywordToGenerateBlogPost);
      }

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      
      <div class="container-fluid mt-5">

      {message && (
        <div className="row justify-content-center">
          <div className="col-6">
            <div class="alert alert-danger" role="alert">{message}</div>
          </div>
        </div>
      )}

        <div className="row p-2 bg-dark">
          <div className="col">

              <div className="text-center">

                {isCustom ? (
                  <>
                    <input
                      ref={inputRef}
                      type="text"
                      placeholder="Enter keyword"
                    />
                    <button type="submit" onClick={generateBlog}>Generate Blog Post</button>
                  </>
                ) : (
                  <>
                  <a className="text-white btn btn-dark" onClick={generateBlog} href="#">Generate a Blog Post</a>
                  &nbsp; &nbsp;
                  {blogPostTitle && (
                    <a className="text-white btn btn-dark" onClick={copyToClipboard} href="#" >Copy to Clipboard</a>
                  )}
                  </>
                )}
                

              </div>
          </div>
        </div>

      
        <div className="row">

            <div className="col-md-3 bg-light border p-5">  
              {keywords && (
                  <>
                  <h3>Keywords</h3>
                  <p>{keywords}</p>
                  </>
                )}
            </div>

            <div className="col-md-9 bg-light p-5 border" style={{"minHeight": "500px"}}>

              <div>
                {blogPostTitle && (
                  <h2>{blogPostTitle.toString()}</h2>
                )}
              </div>

              <div
                ref={textElementRef}
                id="content"
                style={{ width: '80%', height: 'auto', marginTop: '20px'}}
                dangerouslySetInnerHTML={{ __html: blogPost }}
              />

            </div>
        </div>
    </div>
      
 
    </>
    
  );
}




export default AiBlogPost;