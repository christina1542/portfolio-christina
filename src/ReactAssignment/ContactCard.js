import React from "react";
import "./ContactCard.css";

 export const ContactCard = ({ name, email, phone, address }) => {
  return (
    <div className="contact-card">
      
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Phone:</strong> {phone}</p>
      <p><strong>Address:</strong> {address}</p>
    </div>
  );
};

export default ContactCard;
