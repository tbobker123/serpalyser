import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Link from 'next/link';
import SpinningLoader from '../svg/SpinningLoader'
import GreenTick from '../svg/GreenTick';
import Loading from '../svg/Loading';

const MAX_REPORTS_PER_DAY = 2000;

const GenerateReport = () => {

  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [results, setResults] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  const [activeTab, setActiveTab] = useState('tab1');
  const [title, setTitle] = useState('');
  const [throttle, setThrottle] = useState(false);
  const router = useRouter();

  useEffect(() => {
      // Alternative using localStorage:
      let reportCount: any = localStorage.getItem('reportCount');
      let lastReportDate = localStorage.getItem('lastReportDate');

      // Get the current date
      const currentDate = new Date().toISOString().split('T')[0];

      // If the count or last report date does not exist or is not for the current date, initialize them
      if (!reportCount || lastReportDate !== currentDate) {
        reportCount = 0;
        lastReportDate = currentDate;
      }

      // Check if the user has exceeded the maximum reports per day
      if (reportCount >= MAX_REPORTS_PER_DAY) {
        // Display an error message or prevent the form submission
        setThrottle(true);

      } else {

        // Perform your form submission logic

        // Increment the report count
        reportCount++;

        // Store the updated count and last report date back to the storage
        localStorage.setItem('reportCount', reportCount); // For cookies
        localStorage.setItem('lastReportDate', lastReportDate); // For cookies
      }
    
  }, []); 


  const reportDone = async (event) => {
    event.preventDefault();
    router.push(`/report?report=${apiResponse}`);
  }

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!keyword || !location) {
      alert("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      setTitle(keyword);
      const res = await fetch('/api/serpapi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          keyword: keyword,
          location: location,
          results: 20,
        }),
      });
      const data = await res.json();
      if (data.error) {
        alert(data.error);
        setLoading(false);
        return;
      }
      setApiResponse(data.link);
      setDone(true);
    } catch (error) {
      console.error(error);
    }
  };


  return (

    <div className="container m-0 p-0">
        <div className="row justify-content-center text-center">
          <div className="col-xs-12 col-md-8p-3 text-center">
          {!throttle && (
            <div className="d-flex justify-content-center">
              <h3 className="text-center mb-0 ms-2 me-2">Generate your 3 Daily Report</h3>
              {done && (
              <div className="btn btn-primary" onClick={() => {setDone(false); setLoading(false)} }>
                New Report
              </div>
              )}
            </div>
          )}
            <div className="m-2 p-0 bg-white border mt-3 mb-3">

              
          
            {loading ? (
              <div className="d-flex justify-content-between m-2 p-2">
                <div className="h4 fw-bold m-2 p-2">{title}</div>
                {done ? (
                  <div onClick={reportDone} style={{ cursor: "pointer" }} className="h4 fw-bold text-dark m-2 p-2 d-flex">
                    <GreenTick /> <span className="ms-1">View Report</span>
                  </div>
                ) : (
                  <Loading />
                )}
              </div>
            ) : (
              !throttle ? (
              <form onSubmit={handleSubmit} className="form-inline m-auto p-2">
              <div className="form-group d-md-inline-block m-1">
                <input
                  type="text"
                  id="keywordInput"
                  value={keyword}
                  onChange={e => setKeyword(e.target.value)}
                  className="form-control"
                />
              </div>
              <div className="form-group d-md-inline-block m-1">
                <select
                  id="locationInput"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="form-control"
                >
                  <option value="">Select a country</option>
                  <option value="uk">United Kingdom</option>
                  <option value="us">United States</option>
                  <option value="in">India</option>
                  <option value="cn">China</option>
                  <option value="jp">Japan</option>
                  <option value="de">Germany</option>
                  <option value="fr">France</option>
                  <option value="br">Brazil</option>
                  <option value="it">Italy</option>
                  <option value="mx">Mexico</option>
                  <option value="au">Australia</option>
                  <option value="ru">Russia</option>
                  <option value="es">Spain</option>
                  <option value="ca">Canada</option>
                  <option value="za">South Africa</option>
                  <option value="se">Sweden</option>
                  <option value="no">Norway</option>
                  <option value="nl">Netherlands</option>
                  <option value="kr">South Korea</option>
                  <option value="ch">Switzerland</option>
                  <option value="pl">Poland</option>
                  <option value="be">Belgium</option>
                  <option value="dk">Denmark</option>
                  <option value="fi">Finland</option>
                  <option value="tr">Turkey</option>
                  <option value="sg">Singapore</option>
                  <option value="my">Malaysia</option>
                  <option value="th">Thailand</option>
                  <option value="eg">Egypt</option>
                  <option value="sa">Saudi Arabia</option>
                  <option value="ae">United Arab Emirates</option>
                  <option value="id">Indonesia</option>
                </select>
              </div>
          
              <div className="form-group d-md-inline-block">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-100"
                >
                  Submit
                </button>
              </div>
            </form>
            ) : (
              <div className="bg-warning p-3 text-dark fw-bold m-3">
                <h4>You've reached your daily limit.</h4> 
                Come back tomorrow or try <a target="_blank" href="https://seranking.com/keyword-suggestion-tool.html?ga=1729244&source=link">
                   SE Ranking SERP tool
                </a>.
              </div>
            ))}

            
            </div>
          </div>
        </div>
    </div>
  )};

export default GenerateReport;
