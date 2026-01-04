import React, { useState } from "react";

 export const BookingForm = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data.name || !data.email || !data.phone || !data.date || !data.time) {
      setMessage(" Please fill all fields");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(data.email)) {
      setMessage(" Invalid email format");
      return;
    }

    setMessage("Appointment booked successfully!");
    setData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
    });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Clinic Appointment Booking</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" value={data.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={data.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" value={data.phone} onChange={handleChange} />

        <input type="date" name="date" value={data.date} onChange={handleChange} />
        <input type="time" name="time" value={data.time} onChange={handleChange} />

        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
};

export default BookingForm;
