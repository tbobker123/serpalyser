import react, { useState } from 'react';
import Image from 'next/image';
import Faq from '../components/Faq';
import * as Icon from 'react-bootstrap-icons';
import Link from 'next/link';

import { Container, Row, Col, Card, Button, Table } from 'react-bootstrap';

const log = (v) => {
  console.log(v);
}



function HomeSection ({ recent }){
  
  return (

    <>
    {recent.length > 0 && (
      <div className="container">
        <div className="col-12 col-md-8 offset-md-2">

          <h2 className="display-4 fw-bold">Recent Reports</h2>
            <Table striped bordered responsive>
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Location</th>
                  <th>Avg Word Count</th>
                  <th>Median Word Count</th>
                  <th>Date</th>
                  <th></th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {recent.slice(0, 10).map(({ name, date, wordcount_average, wordcount_median, location, fileName }) => (
                  <tr key={Math.random()}>
                    <td style={{ verticalAlign: 'middle'}}><h5 className="m-0 p-0">{name}</h5></td>
                    <td style={{ verticalAlign: 'middle', textAlign: 'center' }}>{location.toUpperCase()}</td>
                    <td style={{ verticalAlign: 'middle', textAlign: 'center' }}>{wordcount_average}</td>
                    <td style={{ verticalAlign: 'middle', textAlign: 'center' }}>{wordcount_median}</td>
                    <td style={{ verticalAlign: 'middle', textAlign: 'center' }}>{date}</td>
                    <td style={{ verticalAlign: 'middle', textAlign: 'center' }}>
                      <Button
                        href={`/report?report=${fileName.replace('.json', '')}`}
                        variant="primary"
                      >
                        Report
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
        </div>
      </div>
    )}


  <section id="about" className="pt-4 pb-4 ps-0 pe-0">
  <div className="container">
    <div className="row">
      <div className="col mb-3">
        <h2 className="display-4 fw-bold">Optimise blog posts</h2>
      </div>
    </div>
    <div className="row justify-content-center">
    <div className="col-md-6">
      <p className="lead mb-5">Our SEO reports <strong>analyse the top ranking pages in SERPs</strong> to help you to write SEO optimised blog posts. Serpalyser uses NLP to uncover hundreds of keywords to target in your content.</p>
  
          <div className="d-flex m-3">
            <Icon.GraphUpArrow className="display-5 me-3"/>
            <p className="fw-bold h5">Analyse top keyword phrases</p>
          </div>
          <div className="d-flex m-3">
            <Icon.FileEarmarkPost className="display-5 me-3"/>
            <p className="fw-bold h5">See post outlines from top ranking results</p>
          </div>
          <div className="d-flex m-3">
            <Icon.Gear className="display-5 me-3"/>
            <p className="fw-bold h5">Generate unlimited SEO reports</p>
          </div>
          <div className="d-flex m-3">
            <Icon.WrenchAdjustable className="display-5 me-3"/> 
            <p className="fw-bold h5">Use your own API keys to be more cost effective</p>
          </div>
      </div>
      <div className="col-md-6">
        <Image
          src="https://serpalyser.com/images/serpalyser_screenshot.png"
          className="img-fluid rounded shadow-lg"
          alt="Description of the image"
          width={700}
          height={700}
        />
      </div>
    </div>
  </div>
</section>

<section className="bg-white mt-md-5" id="services">
    <div className="container px-4">

        <h2 className="display-4 fw-bold">Features</h2>
        <div className="row gx-4 justify-content-center">
            <div className="col-lg-12 d-flex">

            <div className="row grid justify-content-center">
                
                <div className="col-12 col-md-6 col-lg-3 p-2">
                    <div className="border border-2 rounded p-4 h-100 bg-white">
                        <Icon.Google className="display-1"/> 
                        <h2 className="fw-bold">Analyse SERP</h2>
                        <h4>Content Structure</h4>
                        <p>
                        Quickly analyse SERP for recommended word count and blog post outline ideas.
                        </p>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-3 p-2">
                    <div className="border border-2 rounded p-4 h-100 bg-white">
                        <Icon.BodyText className="display-1"/> 
                        <h2 className="fw-bold">Create Content</h2>
                        <h4>Automate with AI</h4>
                        <p>
                        Utilising OpenAI, quickly create blog post outlines and content.
                        </p>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-3 p-2">
                    <div className="border border-2 rounded p-4 h-100 bg-white">
                        <Icon.PencilSquare className="display-1"/> 
                        <h2 className="fw-bold">Text Editor</h2>
                        <h4>Create a draft blog post</h4>
                        <p>
                        Using the built in editor, draft your blog post before pasting it into WordPress.
                        </p>
                    </div>
                </div>
                <div className="col-12 col-md-6 col-lg-3 p-2">
                    <div className="border border-2 rounded p-4 h-100 bg-white">
                        <Icon.QuestionCircleFill className="display-1"/> 
                        <h2 className="fw-bold">Questions</h2>
                        <h4>Get Related questions</h4>
                        <p>
                        SERP analysis sends back related questions for your search for more ideas.
                        </p>
                    </div>
                </div>
            </div>

            </div>
        </div>

        <h2 className="display-4 fw-bold mt-5">Frequently Asked Questions</h2>
        <div className="row gx-4 justify-content-center">
          <Faq />
        </div>
    </div>
  </section>
  </>
  );

}

export default HomeSection;