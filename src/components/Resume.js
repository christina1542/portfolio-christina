export const Resume = () => {
  return (
    <section id="resume" className="section">
      <h2>Resume</h2>
      <p>You can download my resume below:</p>
      {/* <a href="My Resume1.pdf" target="_blank" rel="noreferrer" className="btn">
  View Resume
</a> */}
<button
  type="button"
  className="btn"
  onClick={() => window.location.assign("/resume.pdf")}
>
  View Resume
</button>


    </section>
  );
};

export default Resume;
