
import React from "react";
import "./App.css";

const App = () => {
  return (
    <>
      {/* HEADER */}
      <header className="header" id="home">
        <nav className="navbar">
          <a href="#home" className="logo">
            <span className="logo-icon">&lt;/&gt;</span>
            <span>TechSkills<span className="logo-blue"> Academy</span></span>
          </a>

          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#courses">Courses</a></li>
            <li><a href="#why-us">Why Choose Us</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#registration">Registration</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>

          <a href="#registration" className="nav-btn">
            Get Started →
          </a>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-content">
            <span className="small-heading">
              WELCOME TO TECHSKILLS ACADEMY
            </span>

            <h1>
              Learn Technology.
              <span> Build Your Future.</span>
            </h1>

            <p>
              Welcome to TechSkills Academy, a modern technology
              training institution dedicated to preparing students
              for opportunities in the digital world.
            </p>

            <p>
              We provide practical, industry-relevant technology
              education that helps learners develop professional
              skills, build innovative solutions and become
              confident digital professionals.
            </p>

            <div className="hero-buttons">
              <a href="#courses" className="primary-btn">
                Explore Courses →
              </a>

              <a href="#registration" className="secondary-btn">
                Register Today
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <h3>6+</h3>
                <p>Technology Courses</p>
              </div>

              <div>
                <h3>100%</h3>
                <p>Practical Learning</p>
              </div>

              <div>
                <h3>Future</h3>
                <p>Focused Education</p>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000"
              alt="Students learning technology and programming"
            />

            <div className="floating-card">
              <span>💻</span>
              <div>
                <h4>Learn. Create. Innovate.</h4>
                <p>Your digital future starts here.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about section-padding" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900"
              alt="Technology students working together"
            />
            <div className="experience-box">
              <h3>Digital</h3>
              <p>Skills for Tomorrow</p>
            </div>
          </div>

          <div className="about-content">
            <span className="section-label">ABOUT OUR INSTITUTION</span>

            <h2>About TechSkills Academy</h2>

            <p>
              TechSkills Academy is a technology training institution
              committed to empowering individuals with the knowledge
              and practical skills needed to succeed in today's
              technology-driven society.
            </p>

            <p>
              Our learning approach combines professional instruction,
              practical exercises, teamwork and real-world projects.
              We help students understand technology and apply their
              knowledge to solve everyday challenges.
            </p>

            <p>
              Our commitment is to provide accessible, quality and
              relevant technology education that prepares learners
              for employment, entrepreneurship and innovation.
            </p>

            <div className="mission-vision">
              <div>
                <span>🎯</span>
                <h3>Our Mission</h3>
                <p>
                  To empower learners through quality technology
                  education and practical digital skills.
                </p>
              </div>

              <div>
                <span>🚀</span>
                <h3>Our Vision</h3>
                <p>
                  To become a leading institution developing
                  innovative and skilled technology professionals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COURSES SECTION */}
        <section className="courses section-padding" id="courses">
          <div className="section-heading">
            <span className="section-label">WHAT YOU CAN LEARN</span>
            <h2>Explore Our Technology Courses</h2>
            <p>
              Discover professional technology programmes designed
              to develop your skills and prepare you for the digital
              economy.
            </p>
          </div>

          <div className="course-grid">

            <div className="course-card">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
                alt="Web developer working on a computer"
              />
              <div className="course-info">
                <span className="course-icon">🌐</span>
                <h3>Web Development</h3>
                <p>
                  Learn how to create modern websites using HTML,
                  CSS, JavaScript and React.
                </p>
                <p>
                  Develop frontend and backend skills, build
                  responsive websites and create real-world web
                  applications.
                </p>
                <a href="#registration">Enrol Now →</a>
              </div>
            </div>

            <div className="course-card">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=700"
                alt="Computer hardware and software development"
              />
              <div className="course-info">
                <span className="course-icon">💻</span>
                <h3>Software Development</h3>
                <p>
                  Understand software engineering principles,
                  programming languages and application development.
                </p>
                <p>
                  Learn problem-solving, software testing,
                  application architecture and how to develop
                  reliable software systems.
                </p>
                <a href="#registration">Enrol Now →</a>
              </div>
            </div>

            <div className="course-card">
              <img
                src="https://images.unsplash.com/photo-1626785774573-4b799315345d?w=700"
                alt="Creative graphic design workspace"
              />
              <div className="course-info">
                <span className="course-icon">🎨</span>
                <h3>Graphic Design & UI/UX</h3>
                <p>
                  Discover visual communication, graphic design
                  principles, colour theory and digital creativity.
                </p>
                <p>
                  Learn to design attractive interfaces, user
                  experiences, logos, posters and professional
                  digital products.
                </p>
                <a href="#registration">Enrol Now →</a>
              </div>
            </div>

            <div className="course-card">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700"
                alt="Data analytics displayed on computer screens"
              />
              <div className="course-info">
                <span className="course-icon">📊</span>
                <h3>Data Science & AI</h3>
                <p>
                  Learn how to collect, organize, analyse and
                  interpret information using modern technologies.
                </p>
                <p>
                  Explore Python programming, data visualization,
                  machine learning and artificial intelligence.
                </p>
                <a href="#registration">Enrol Now →</a>
              </div>
            </div>

            <div className="course-card">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700"
                alt="Cybersecurity digital security concept"
              />
              <div className="course-info">
                <span className="course-icon">🔐</span>
                <h3>Cybersecurity</h3>
                <p>
                  Understand digital security, network protection,
                  information security and common cyber threats.
                </p>
                <p>
                  Develop skills in ethical security practices,
                  risk management and protecting computer systems.
                </p>
                <a href="#registration">Enrol Now →</a>
              </div>
            </div>

            <div className="course-card">
              <img
                src="https://framerusercontent.com/images/hz8ArevAR1IFBtsleuOl14vL63Q.webp"
                alt="Mobile application displayed on smartphone"
              />
              <div className="course-info">
                <span className="course-icon">📱</span>
                <h3>Mobile App Development</h3>
                <p>
                  Learn how to design and develop applications
                  for smartphones and mobile devices.
                </p>
                <p>
                  Explore mobile interfaces, application logic,
                  responsive layouts and mobile app development
                  technologies.
                </p>
                <a href="#registration">Enrol Now →</a>
              </div>
            </div>

          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="why-us section-padding" id="why-us">
          <div className="section-heading">
            <span className="section-label">OUR ADVANTAGE</span>
            <h2>Why Choose TechSkills Academy?</h2>
            <p>
              We provide the right environment, guidance and
              practical experience to help you grow.
            </p>
          </div>

          <div className="features-grid">

            <div className="feature-card">
              <span>👨‍🏫</span>
              <h3>Qualified Instructors</h3>
              <p>
                Learn from knowledgeable instructors who guide
                students through technology concepts and practical
                development.
              </p>
            </div>

            <div className="feature-card">
              <span>🛠️</span>
              <h3>Hands-On Training</h3>
              <p>
                Gain practical experience by completing exercises,
                assignments and projects based on real-world needs.
              </p>
            </div>

            <div className="feature-card">
              <span>💡</span>
              <h3>Relevant Courses</h3>
              <p>
                Study modern technology subjects designed to
                develop skills needed in the changing digital world.
              </p>
            </div>

            <div className="feature-card">
              <span>🕒</span>
              <h3>Flexible Learning</h3>
              <p>
                Explore learning opportunities designed to support
                different schedules and individual learning needs.
              </p>
            </div>

            <div className="feature-card">
              <span>🤝</span>
              <h3>Career Mentorship</h3>
              <p>
                Receive guidance on building projects, developing
                professional skills and preparing for career
                opportunities.
              </p>
            </div>

            <div className="feature-card">
              <span>🏆</span>
              <h3>Project-Based Learning</h3>
              <p>
                Build a portfolio of practical projects that
                demonstrates your knowledge and technical abilities.
              </p>
            </div>

          </div>
        </section>

        {/* LEARNING ENVIRONMENT */}
        <section className="environment section-padding">
          <div className="section-heading">
            <span className="section-label">LEARN BY DOING</span>
            <h2>Our Learning Environment</h2>
            <p>
              A modern learning environment where creativity,
              teamwork and technology come together.
            </p>
          </div>

          <div className="environment-content">
            <div className="environment-text">
              <h3>Experience Practical Technology Education</h3>

              <p>
                At TechSkills Academy, students learn by doing.
                Our approach encourages learners to practise
                programming, explore new technologies and develop
                solutions to practical problems.
              </p>

              <p>
                Students participate in individual assignments,
                group projects and instructor-guided activities.
                This creates opportunities to improve technical
                abilities, teamwork, communication and confidence.
              </p>

              <p>
                Our learning environment encourages creativity,
                innovation and continuous improvement, helping
                students prepare for real technology challenges.
              </p>

              <a href="#registration" className="primary-btn">
                Become a Student →
              </a>
            </div>

            <div className="gallery">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
                alt="Students learning computer programming"
              />

              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800"
                alt="Students collaborating on technology projects"
              />

              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
                alt="Modern computer programming workspace"
              />
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="testimonials section-padding" id="testimonials">
          <div className="section-heading">
            <span className="section-label">STUDENT EXPERIENCES</span>
            <h2>What Our Students Say</h2>
            <p>
              Discover how practical learning can help students
              develop confidence and technical skills.
            </p>
          </div>

          <div className="testimonial-grid">

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p>
                "Studying at TechSkills Academy has helped me
                understand web development from the basics to
                building responsive websites. The practical
                projects have improved my confidence and skills."
              </p>
              <div className="student">
                <img
                  src="https://i.pravatar.cc/100?img=12"
                  alt="Portrait of student James"
                />
                <div>
                  <h3>James Mwangi</h3>
                  <span>Web Development Student</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p>
                "The learning experience is engaging and practical.
                I have learned how to use design tools, understand
                user interfaces and turn creative ideas into
                attractive digital designs."
              </p>
              <div className="student">
                <img
                  src="https://i.pravatar.cc/100?img=47"
                  alt="Portrait of student Sarah"
                />
                <div>
                  <h3>Sarah Wanjiku</h3>
                  <span>Graphic Design Student</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p>
                "The instructors explain concepts clearly and
                encourage students to practise. I have developed
                new technical knowledge and gained a better
                understanding of cybersecurity."
              </p>
              <div className="student">
                <img
                  src="https://i.pravatar.cc/100?img=11"
                  alt="Portrait of student David"
                />
                <div>
                  <h3>David Otieno</h3>
                  <span>Cybersecurity Student</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* REGISTRATION */}
        <section className="registration section-padding" id="registration">
          <div className="registration-container">

            <div className="registration-info">
              <span className="section-label">START YOUR JOURNEY</span>

              <h2>Register With Us Today</h2>

              <p>
                Are you ready to develop your technology skills
                and build a successful digital future?
              </p>

              <p>
                Complete our registration form to express your
                interest in joining TechSkills Academy. Our
                admissions team can use your details to follow
                up about available courses and learning options.
              </p>

              <div className="registration-benefits">
                <p>✓ Practical technology training</p>
                <p>✓ Professional learning guidance</p>
                <p>✓ Industry-relevant skills</p>
                <p>✓ Project-based learning</p>
              </div>

              <div className="registration-contact">
                <span>📧</span>
                <div>
                  <h4>Need more information?</h4>
                  <p>info@techskillsacademy.com</p>
                </div>
              </div>
            </div>

            <form className="registration-form">

              <h3>Student Registration Form</h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullname">Full Name *</label>
                  <input
                    type="text"
                    id="fullname"
                    name="fullname"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+254 700 000 000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="gender">Gender</label>
                  <select id="gender" name="gender">
                    <option value="">Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="course">Course of Interest *</label>
                <select id="course" name="course" required>
                  <option value="">Choose your course</option>
                  <option>Web Development</option>
                  <option>Software Development</option>
                  <option>Graphic Design and UI/UX</option>
                  <option>Data Science and Artificial Intelligence</option>
                  <option>Cybersecurity</option>
                  <option>Mobile Application Development</option>
                </select>
              </div>

              <div className="form-group">
                <label>Preferred Learning Mode</label>

                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      name="learningMode"
                      value="Physical"
                    />
                    Physical
                  </label>

                  <label>
                    <input
                      type="radio"
                      name="learningMode"
                      value="Online"
                    />
                    Online
                  </label>

                  <label>
                    <input
                      type="radio"
                      name="learningMode"
                      value="Hybrid"
                    />
                    Hybrid
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="education">
                  Highest Education Level
                </label>

                <select id="education" name="education">
                  <option value="">Select education level</option>
                  <option>Primary Education</option>
                  <option>Secondary Education</option>
                  <option>Certificate</option>
                  <option>Diploma</option>
                  <option>Degree</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Additional Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your interests..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Submit Registration →
              </button>

              <p className="form-note">
                * Required fields. This demonstration form does not
                send or store registration details.
              </p>

            </form>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section-padding" id="contact">
          <div className="section-heading">
            <span className="section-label">GET IN TOUCH</span>
            <h2>Contact TechSkills Academy</h2>
            <p>
              Have questions about our courses? We would love
              to hear from you.
            </p>
          </div>

          <div className="contact-grid">

            <div className="contact-card">
              <span>📍</span>
              <h3>Our Address</h3>
              <p>Technology Learning Centre</p>
              <p>Naivasha, Nakuru County, Kenya</p>
            </div>

            <div className="contact-card">
              <span>📧</span>
              <h3>Email Address</h3>
              <a href="mailto:info@techskillsacademy.com">
                info@techskillsacademy.com
              </a>
            </div>

            <div className="contact-card">
              <span>📞</span>
              <h3>Phone Number</h3>
              <a href="tel:+254700000000">
                +254 700 000 000
              </a>
            </div>

            <div className="contact-card">
              <span>🕒</span>
              <h3>Opening Hours</h3>
              <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
              <p>Saturday: 9:00 AM - 1:00 PM</p>
            </div>

          </div>

          <div className="social-links">
            <h3>Connect With Us</h3>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">

          <div className="footer-about">
            <a href="#home" className="logo footer-logo">
              <span className="logo-icon">&lt;/&gt;</span>
              <span>TechSkills<span className="logo-blue"> Academy</span></span>
            </a>

            <p>
              Empowering individuals with practical technology
              skills, professional knowledge and innovative
              thinking for a better digital future.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#courses">Our Courses</a>
            <a href="#why-us">Why Choose Us</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#registration">Registration</a>
          </div>

          <div className="footer-links">
            <h3>Our Courses</h3>
            <a href="#courses">Web Development</a>
            <a href="#courses">Software Development</a>
            <a href="#courses">Graphic Design</a>
            <a href="#courses">Data Science & AI</a>
            <a href="#courses">Cybersecurity</a>
            <a href="#courses">Mobile Development</a>
          </div>

          <div className="footer-links">
            <h3>Contact Information</h3>
            <p>Naivasha, Kenya</p>
            <a href="mailto:info@techskillsacademy.com">
              info@techskillsacademy.com
            </a>
            <a href="tel:+254700000000">
              +254 700 000 000
            </a>
            <a href="#contact">Contact Us</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            Copyright © 2026 TechSkills Academy. All Rights Reserved.
          </p>
          <a href="#home">Back to Top ↑</a>
        </div>
      </footer>
    </>
  );
};

export default App;
