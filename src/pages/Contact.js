import React from 'react';
import ContactForm from '../components/ContactForm';
import './Contact.css';

const Contact = () => {
  return (
    <div className="page-container">
      <h1 className="glitch" data-text="Contact Me">Contact Me</h1>
      <ContactForm />
    </div>
  );
};

export default Contact;
