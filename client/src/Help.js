import React from "react";
import Faq from "react-faq-component";
import "./help.css";
import "./index.css";

const faqData = {
  title: "Frequently Asked Questions",
  rows: [
    {
      title: "What do I need to get started?",
      content:
        "To run this system locally, make sure you have the MetaMask browser extension installed and Ganache set up to simulate an Ethereum blockchain.",
    },
    {
      title: "How can I learn how the system functions?",
      content:
        "The FAQ below walks you through common questions. If you're stuck, feel free to check the code or reach out to the creators.",
    },
    {
      title: "Should I register as a Buyer or Seller?",
      content:
        "If you're selling land, register as a Seller. If you're interested in purchasing land, sign up as a Buyer.",
    },
    {
      title: "Why can't I request land right after registering as a Buyer?",
      content:
        "Your account and uploaded documents must first be verified by a Land Records Officer. Once approved, you’ll be able to request land properties.",
    },
    {
      title: "Why can't I list land immediately after registering as a Seller?",
      content:
        "As with Buyers, Seller profiles must also be verified before they can list any property.",
    },
    {
      title: "Who built this project?",
      content:
        "This system was developed by Ashik Paul Eldo, Karan Agrawal, Pavitra Khare & Priyanshu Sharma as a collaborative project. Feel free to contact us with any feedback or questions.",
    },
  ],
};

const faqStyles = {
  bgColor: "#f9f9f9",
  titleTextColor: "#222",
  rowTitleColor: "#333",
  rowContentColor: "#555",
  arrowColor: "#888",
  rowContentPaddingBottom: "15px",
  transitionDuration: "0.3s",
  timingFunc: "ease-in-out",
};

const faqConfig = {
  animate: true,
  tabFocus: true,
};

export default function Help() {
  return (
    <div className="help-wrapper">
      <div className="faq-section">
        <h2 className="faq-heading">Need Assistance?</h2>
        <p className="faq-subtext">
          Here are some common questions and answers to help you navigate the platform.
        </p>
        <div className="faq-container">
          <Faq data={faqData} styles={faqStyles} config={faqConfig} />
        </div>
      </div>
    </div>
  );
}
