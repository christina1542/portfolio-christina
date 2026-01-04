import React from "react";

 export const Greeting = () => {
  // Get current hour
  const currentHour = new Date().getHours();

  let message = "";

  // Conditional Rendering
  if (currentHour < 12) {
    message = "Good Morning ";
  } else if (currentHour >= 12 && currentHour <= 18) {
    message = "Good Afternoon ";
  } else {
    message = "Good Evening ";
  }

  return (
    <div>
      <h2>{message}</h2>
    </div>
  );
};

export default Greeting;
