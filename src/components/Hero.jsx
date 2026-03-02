import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useEffect, useRef } from "react";
import lottie from "lottie-web";
import devAnimation from "../assets/dev.json";

function Hero() {
  const animationRef = useRef(null);

  useEffect(() => {
    const anim = lottie.loadAnimation({
      container: animationRef.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      animationData: devAnimation,
    });

    return () => anim.destroy();
  }, []);

  return (
    <section id="home" className="hero">

      {/* LEFT SIDE */}
      <div className="hero-left">

        <h1 className="hero-title">
          Hi, I'm Anukul <span className="wave">👋</span>
        </h1>

        <p className="hero-subtitle">
          A passionate Software Developer with hands-on experience in React.js,
          Node.js, and modern web technologies. I enjoy building scalable,
          efficient, and user-friendly applications that deliver real value.
        </p>

        <div className="social-icons">
          <a href="https://github.com/Anukul087/" target="_blank" rel="noreferrer">
            <FaGithub size={24} />
          </a>

          <a href="https://www.linkedin.com/in/anukul-singh-8a4823288/" target="_blank" rel="noreferrer">
            <FaLinkedin size={24} />
          </a>

          <a href="mailto:proanukul087@gmail.com">
            <FaEnvelope size={24} />
          </a>
        </div>

        <div className="hero-buttons">
          <a href="#contact">
            <button className="primary-btn">Contact Me</button>
          </a>

          <a
            href="https://drive.google.com/drive/u/0/mobile/folders/1kn-7pF9HtiQgvHGcKcs8AEZ_rjtF-mf6"
            target="_blank"
            rel="noreferrer"
          >
            <button className="secondary-btn">View Resume</button>
          </a>
        </div>

      </div>

      {/* RIGHT SIDE ANIMATION */}
      <div className="hero-right">
        <div
          ref={animationRef}
          className="hero-animation"
        />
      </div>

    </section>
  );
}

export default Hero;