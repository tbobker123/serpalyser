import { React, useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/router';
import AiBlogPost from '@/components/AiBlogPost';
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

    <AiBlogPost></AiBlogPost>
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

export default AiContent;
