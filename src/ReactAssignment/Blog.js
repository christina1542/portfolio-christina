import React from "react";
import "./Blog.css";
import blogImage from "./blog.png";

export const Blog = () => {
  var title = "10 Tips for Effective Time Management";
  var author = "John Doe";
  var description =
    "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";

  const containerStyle = {
    width: "400px",
    margin: "20px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9",
    textAlign: "center",
  };

  const titleStyle = {
    color: "#333",
    fontSize: "22px",
    marginBottom: "10px",
  };

  const authorStyle = {
    color: "#777",
    fontSize: "14px",
    marginBottom: "15px",
  };

  const descriptionStyle = {
    fontSize: "15px",
    color: "#555",
  };

  return (
    <div className="blog-container" style={containerStyle}>
      <img src={blogImage} alt="Blog Thumbnail" className="blog-image" />

      <h2 style={titleStyle}>{title}</h2>
      <p style={authorStyle}>By {author}</p>
      <p style={descriptionStyle}>{description}</p>
    </div>
  );
};

export default Blog;
