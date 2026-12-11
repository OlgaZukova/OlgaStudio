
import logo from './OlgaStudio.png'
import './App.css'

function App() {
  return (
    <div className="website">

      <header className="header">
      <img
         src={logo}
        alt="OlgaStudio"
        className="brand-image"
      />

        <nav>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Creative Web Design</h1>
          <p>Design. Development. Digital Creativity.</p>
          <p className="hero-description">
            Modern and responsive
            websites for small businesses.
          </p>

          <a href="#portfolio" className="hero-button">
             View My Work
          </a>
        </section>

        <section id="portfolio" className="portfolio">

          <p className="section-label">MY RECENT WORK</p>

          <h2>Selected Projects</h2>

          <p className="portfolio-intro">
              A collection of projects built with creativity,
              curiosity and modern web technologies.
          </p>

        <div className="portfolio-grid">

        <article className="project-card">
        <img
          src="/Recipe.png"
          alt="Recipe App preview"
          className="project-image"
        />
        <span className="project-number">01</span>
        <h3>Recipe App</h3>
        <p>
          A recipe search application using React
          and TheMealDB API.
        </p>
        <span className="project-tech">React · JavaScript · API</span>
        <a
         href="https://github.com/OlgaZukova/Recipe-App"
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub ↗
        </a>
        </article>

        <article className="project-card">
        <img
          src="/Relax.png"
          alt="Wheel of Tips preview"
          className="project-image"
        />
        <span className="project-number">02</span>
        <h3>Wheel of Tips</h3>
        <p>
          A simple and interactive application
          that suggests activities for your free time.
        </p>
        <span className="project-tech">React · JavaScript · API</span>
        <a
          href="https://github.com/OlgaZukova/wheel_of_tips"
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub ↗
        </a>
      </article>

    
      <article className="project-card">
      <img
        src="/anne.png"
        alt="Charr Anne Vocals website preview"
        className="project-image"
      />
      <span className="project-number">03</span>

      <h3>Charr Anne Vocals</h3>

      <p>
        A stylish website concept for a wedding
        and events singer, designed with an elegant
        and modern visual identity.
      </p>

      <span className="project-tech">
        React · Tailwind CSS · Framer Motion
      </span>

      <a
        href="https://github.com/OlgaZukova/Charr-Anne-Vocals"
        target="_blank"
        rel="noreferrer"
      >
         View on GitHub ↗
      </a>
      </article>

    </div>

    </section>
    </main>

    </div>
  )
}

export default App
