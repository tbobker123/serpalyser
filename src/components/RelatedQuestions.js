import React from 'react';

const RelatedQuestions = ({ relatedQuestions }) => (
  <div>
    <h2 className="text-left mt-4">Related Questions</h2>
    <table className="table table-light mt-3 table-responsive">
      <thead>
        <tr>
            <th scope="col">Question</th>
            <th scope="col">Title</th>
            <th scope="col">Snippet</th>
        </tr>
      </thead>
      <tbody>
        {relatedQuestions ? (
          relatedQuestions.map((question, index) => (
            <tr key={index}>
              <td className="border border-gray-500 text-nowrap align-middle">
                <a href={question.link} target="_blank" className="h5">
                  {question.question}
                </a>
              </td>
              <td className="border border-gray-500 align-middle">{question.title}</td>
              <td className="border border-gray-500 align-middle">
              {question.snippet && question.snippet.length > 255
                ? question.snippet.slice(0, question.snippet.lastIndexOf(" ", 140)) + "..."
                : question.snippet || "No snippet found"
              }
              </td>
            </tr>
          ))
        ) : (
          <p>No related questions available</p>
        )}
      </tbody>
    </table>
  </div>
);

export default RelatedQuestions;
