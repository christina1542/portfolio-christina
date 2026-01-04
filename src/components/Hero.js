 export const Hero = () => {
  return (
    <section className="hero">
      <h1>Hi, I'm a Frontend Developer</h1>
      <p>
        I build responsive and user-friendly web applications using React.
      </p>
      <p>You can download my resume below:</p>
      <a href="/resume.pdf" className="btn" download>
        Download Resume
      </a>
    </section>
  );
};

export default Hero;
