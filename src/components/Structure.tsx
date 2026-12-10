import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';


const capitalizeFirstTwoCharacters = (str) => {
  if (str.length < 2) {
    // If the string has less than 2 characters, return the string as is
    return str;
  }

  return str.substr(0, 2).toUpperCase() + str.substr(2);
};

const removeHTMLandCSS = (str) => {
  // Remove HTML tags
  const withoutHTML = str.replace(/<[^>]+>/g, '');

  // Remove CSS styles
  const withoutCSS = withoutHTML.replace(/style="[^"]*"/g, '');

  return withoutCSS;
};

const ProcessHeading = ({ item, unique }: any) => {
  let padding = "ms-" + item[1] + " p-2 border bg-light mb-1 fw-bold";
  let classes;

  switch (item[1]) {
    case "1":
      classes = "h3 m-0";
      break;
    case "2":
      classes = "h5 m-0";
      break;
    // Add more cases for different heading levels if needed
    default:
      classes = "h6 m-0";
  }

  let text = removeHTMLandCSS(capitalizeFirstTwoCharacters(item)).split('-');
  let heading = text[0];
  let headingText = text[1];

  return (
    <div className={padding} key={unique}>
      <div className={classes}>
        <strong className="p-1 text-center bg-light text-dark">{heading}</strong>
        <p className="ms-3 d-inline">{headingText}</p>
      </div>
    </div>
  );
};

const Structure = ({ item, id, title, source, link }) => {

  const [showModal, setShowModal] = useState(false);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };
  
    return (
      <>
      <Button onClick={handleOpenModal}>Structure</Button>

      <Modal show={showModal} onHide={handleCloseModal} className="modal-lg">
        <Modal.Header closeButton>
          <Modal.Title>
            <div className="h3 fw-bold">{title}</div>
            <div className="h4">
              <a href={link} target="_blank" rel="noopener noreferrer">
                {source}
              </a>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {!item || !Array.isArray(item) ? (
              <h4>No structure found</h4>
            ) : (
              item.map((item, key) => (
                <ProcessHeading item={item} key={key} />
              ))
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      </>
    );
};

export default Structure;