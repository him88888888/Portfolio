import cv from "../assets/CV.pdf";
const Body = () => {
  return (
    <>
   



        {/* <div class="bg-container">
        <div class="blob-1"></div>
        <div class="blob-2"></div>
        </div> */}

   
    <main class="container">
        <section class="hero">
            <div class="reveal-text">
                <span class="badge">Open for Opportunities.</span>
                <h1>Engineering <br></br><span class="gradient-text">Seamless Solutions</span></h1>
                
               
                <div class="typewriter-container">
                    <p class="typewriter">Specializing in Python & MERN Stack.Learning and growing continuously with new ideas and new domains.</p>
                </div>

                <div class="btn-group">
                    <a href="https://github.com/him88888888/" class="btn-primary">Projects</a>
                    <a href={cv} class="btn-secondary">My Resume</a>
                </div>
            </div>
        </section>

        <section id="skills" class="skills-section">
            <h2 class="title">Technical Domains</h2>
            <div class="skills-grid">
                <div class="skill-card">
                    <div class="icon">💻</div>
                    <h3>Python</h3>
                    <p>Deep understanding and intrest in Python programming</p>
                </div>
                <div class="skill-card">
                    <div class="icon">⚙️</div>
                    <h3>MERN Stack</h3>
                    <p>Focusing on scalable MERN Stack projects and developments</p>
                </div>
                <div class="skill-card">
                    <div class="icon">🤖</div>
                    <h3>AI</h3>
                    <p>Learning Generative AI for future growth in tech.</p>
                </div>
                <div class="skill-card">
                    <div class="icon">💻</div>
                    <h3>Linux</h3>
                    <p>Exploring the Linux way of life!!</p>
                </div><div class="skill-card">
                    <div class="icon">👽</div>
                    <h3>Cyber Security</h3>
                    <p>Exposure in Cyber Security with certifications by professional trainers.</p>
                </div><div class="skill-card">
                    <div class="icon">📐</div>
                    <h3>DSA</h3>
                    <p>Exploring the DSA Ocean for gaining clear and structured data flof and data control. </p>
                </div>
            </div>
        </section>
    </main>





    </>
  )
}

export default Body