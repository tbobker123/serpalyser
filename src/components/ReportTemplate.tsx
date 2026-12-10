import react from 'react';
import OrganicResults from './OrganicResults';
import RelatedQuestions from './RelatedQuestions';
import Keywords from './Keywords';
import RelatedSearches from './RelatedSearches';
import NlpKeywords from './NlpKeywords';
import AiKeywords from './AiKeywords';
import Image from 'next/image';
import { Button } from 'react-bootstrap';
import * as Icon from 'react-bootstrap-icons';

const ReportTemplate = ( {apiResponse }) => (
  <>
    <div>

    <div className="h1 display-1 fw-bold text-center">{apiResponse.search_parameters.q}</div>
    <div className="h2 display-3 text-center">Recommended Word Count: {apiResponse.recommended}</div>

    <Button variant="secondary" className="mb-5">
        <div className="d-flex">
          <div className="me-2"><Icon.ArrowLeftCircleFill/></div>
          <div className="">Back</div>
        </div>
    </Button>

    <div className="container-fluid">
      <div className="row">
        <div className="col-md-2 mb-4 bg-light overflow-scroll">
          <RelatedSearches relatedSearches={apiResponse.related_searches} />
          <AiKeywords AiKeywords={apiResponse.aikeywords} />
          <NlpKeywords NlpKeywords={apiResponse.keywords} />
        </div>
        <div className="col-md-8">
          <RelatedQuestions relatedQuestions={apiResponse.related_questions} />  
          <div className="mb-5">
          <a href="https://seranking.com/easy-to-use.html?ga=1729244&source=banner">
            <Image 
            src="https://promo.seranking.com/promo-banners/ed83fe635778d7fea0eb82b0ed3630cf.jpg" 
            width={1075} 
            height={349} alt="SE Ranking" />
          </a>
          </div>  
          <OrganicResults organicResults={apiResponse.organic_results} />
        </div>
        <div className="col-md-2 mb-4 bg-light overflow-scroll">
          <NlpKeywords NlpKeywords={apiResponse.keywords} />
        </div>
      </div>
    </div>
  </div>
  
  </>
);

export default ReportTemplate;