import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import './App.css'

const App = () => {
  return (
    <>

      <div className="container">
        <div className="card">

          <header>
            <div className="navBar">
              <a href={import.meta.env.VITE_GITHUB_URL} target="_blank" rel="noopener noreferrer"><FaGithub size={30} /></a>

              <a href={import.meta.env.VITE_LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><FaLinkedin size={30} /></a>

              <a href={import.meta.env.VITE_EMAIL} target="_blank"><FaEnvelope size={30} /></a>
            </div>
          </header>

          <main>

            <section className="hero">
              <h1>Precious Emmanuel O.</h1>

              <div className="title">
                <h2>
                  Junior Frontend Developer
                </h2>
              </div>

              <div className="heroPara">
                Port Harcourt, River State, Nigeria.
              </div>

              {/* Download CV:{" "} */}
              <a href=" https://docs.google.com/document/d/1WL2lvGM7kmafsN558krOyflMEKF6W2km3xTnCc84DoE/export?format=pdf">Download CV</a>{" "}
            </section>

            <section className="about">

              <div className="about">

                <h3>PROFESSIONAL SUMMARY</h3>

                <div className="aboutPara">
                  Detail-oriented Junior Frontend Developer with a strong foundation in HTML5, CSS3, JavaScript (ES6+) React.js, and TypeScript. Skilled at turning Figma designs into responsive, interactive web applications with dynamic state management and local storage persistence. Proven ability to build clean, user-friendly products and take them from concept to deployment.
                </div>

              </div>

            </section>

            {/* Education */}
          <section className="education">

            <div className="education">
              <h3>EDUCATION</h3>
              Bachelor of Science in Education (B.Sc.Ed.)
              Ignatius Ajuru University of Education, Port Harcourt, Nigeria | 2021 – 2025
            </div>
          </section>


          {/* Skills section */}

          <section className="skills">
            <h3>TECHNICAL SKILLS</h3>

            <ul className="skillLists">

              <li> Frontend Technologies: HTML5, CSS3, JavaScript (ES6+), React.js, TypeScript
              </li>

              <li>
                Design: Figma
              </li>

              <li>
                Development Tools & Concepts: Git, GitHub, GitHub Pages, Netlify, Component-Based Architecture

              </li>
            </ul>

          </section>



          </main>




        </div>
      </div>

    </>
  )
}
export default App