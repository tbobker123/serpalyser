import React from 'react';
import Structure from './Structure';


const extractDomainFromUrl = (url) => {
  // Create a new URL object
  var urlObject = new URL(url);

  // Extract the hostname (domain) from the URL
  var domain = urlObject.hostname;

  // Return the domain name
  return domain;
}

const OrganicResults = ({ organicResults }) => (
  <>
    <h2 className="text-left mt-4">Search Results</h2>
    <div className="table-responsive">
    <table className="sm:container">
      <thead>
        <tr>
          <th className="border border-gray-500 p-2">Position</th>
          <th className="border border-gray-500 p-2">Title</th>
          <th className="border border-gray-500 p-2">Source</th>
          <th className="border border-gray-500 p-2">Description</th>
          <th className="border border-gray-500 p-2">Word Count</th>          
          <th className="border border-gray-500 p-2">Structure</th>
          <th className="border border-gray-500 p-2">Authority</th>
        </tr>
      </thead>
      <tbody>
        {organicResults.map((result, index) => (
          <tr key={index}>
            <td className="border border-gray-500 p-2">{result.position}</td>
            <td className="border border-gray-500 p-2">
              <a href={result.link} target="_blank" rel="noopener noreferrer">{result.title}</a>
            </td>
            <td className="border border-gray-500 p-2"><strong>{result.source}</strong><br />{extractDomainFromUrl(result.link)}</td>
            <td className="border border-gray-500 p-2">{result.snippet}</td>
            <td className="border border-gray-500 p-2">{result.wordcount}</td>
            <td className="border border-gray-500 p-2">
              <Structure item={result.structure} id={index} title={result.title} source={extractDomainFromUrl(result.link)} link={result.link} />
            </td>
            <td className="border border-gray-500 p-2">
              <a target="_blank" href={`https://online.seranking.com/research.competitor.html/?input=${result.source}`}>Authority Scores</a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  </>
);

export default OrganicResults;
