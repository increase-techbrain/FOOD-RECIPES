import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft } from "@fortawesome/free-solid-svg-icons";

function QuoteSection() {
  return (
    <div className="section quote">
      <p className="qoute-text">
        <FontAwesomeIcon icon={faQuoteLeft} />
        We believe food is more than a meal; it's a story told through flavors, 
        a memory made with every bite, the warmth of care in every ingredient, 
        the art of passion on a plate, joy served fresh every day, love shared 
        with the world it's Increalicious, where happiness is tasted.
      </p>
      <p className="qoute-auther">-Increalicious Food Hub</p>
    </div>
  );
}

export default QuoteSection;
