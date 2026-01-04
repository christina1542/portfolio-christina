import React from "react";
import { personsData } from "./personsData";

// Function to calculate age from date of birth
const calculateAge = (dob) => {
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();

  // Adjust age if birthday hasn't occurred yet this year
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
};

const PersonDetails = () => {
  return (
    <div>
      <h2>Person Details</h2>
      <ul>
        {personsData.map((person, index) => (
          <li key={index}>
            <strong>Name:</strong> {person.name} <br />
            <strong>Date of Birth:</strong> {person.dateOfBirth} <br />
            <strong>Age:</strong> {calculateAge(person.dateOfBirth)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PersonDetails;
