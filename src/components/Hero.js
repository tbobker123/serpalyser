import React from "react";
import GenerateReport from '../components/GenerateReport';


const hero = (props) => (
  <div className="container-fluid bg-primary">
  <div className="row justify-content-center text-center">
    <div className="col-xs-12 col-md-7 mt-3 p-3">
      <h1 className="fw-bolder display-2 text-white">Analyse Search Engine Results Pages</h1>
      <div className="lead display-6 text-white">Find keywords, Analyse Content Structure <br/> Recommended word count and more..</div>  
    </div>
  </div>
  <div className="row justify-content-center text-center mt-3">
    <div className="col col-md-6 p-3 bg-light">
      <GenerateReport />
      <div className="text-center">
        <p className="h5">Find <strong>long tail keywords</strong> using SE Ranking,the <strong>best SEO keyword research tool</strong>!</p> 
        <iframe src="https://online.seranking.com/affiliatewidget.html?id=1729244&amp;lang=en&amp;full=1&amp;small=1" frameBorder="0" width="100%" height="80px"></iframe>
        <a className="h3" href="https://www.cloudways.com/en/?id=609069" target="_blank">Cloudways - best managed cloud hosting provider</a>
        <div className="col-12 text-center">
          <a target="_blank" className="fw-bold" href="https://tools.flipsnap.net">Don't miss our <strong>free seo tools</strong></a>
        </div>
      </div>
    </div>
  </div>
</div>
)

export default hero;