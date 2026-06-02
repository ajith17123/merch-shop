import '../assets/style/About.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import "aos/dist/aos.css";
import AOS from 'aos';
import about from '../assets/images/about.jpg';

function About () {

    return (

<>

{/* {aboutsection} */}

<section className="epic-about-sec">

            <div className="about-hero-banner text-center d-flex align-items-center justify-content-center" data-aos="zoom-out">
                <div className="container">
                    <span className="about-badge" data-aos="fade-up">SINCE 2026</span>
                    <h1 className="about-main-title" data-aos="fade-up" data-aos-delay="200">
                        Our Story Epic Vibe
                    </h1>
                    <p className="about-subtitle" data-aos="fade-up" data-aos-delay="400">
                        A digital community space pushing boundaries through premium curated merchandise and limited edition design drops.
                    </p>
                </div>
            </div>

            <div className="container py-5">
                <div className="row align-items-center py-4">
                    <div className="col-md-6 mb-4" data-aos="fade-right">
                        <div className="about-img-frame">
                            <img src={about} alt="dress" />
                        </div>
                    </div>
                    <div className="col-md-6" data-aos="fade-left">
                        <h2 className="section-sub-heading">THE CULTURE ARCHITECTURE</h2>
                        <p className="about-para">
                            At Epic Vibe, we believe clothing isn't just fabric—it's a statement logic expression. Born out of coding marathons and digital creative spaces, our merch lines combine clean structured layout syntax with bold streetwear patterns.
                        </p>
                        <p className="about-para">
                            Every piece is carefully custom-crafted, keeping the community aesthetics in mind. We track limited releases using absolute drop matrix pipelines so your drip remains completely exclusive.
                        </p>
                    </div>
                </div>

                <hr className="about-divider my-5" />

                <div className="row text-center counters-grid-row py-4" data-aos="fade-up">
                    <div className="col-md-4 mb-4">
                        <div className="metric-tile">
                            <h3 className="metric-num">100%</h3>
                            <p className="metric-lbl">Premium Heavyweight Cotton</p>
                        </div>
                    </div>
                    <div className="col-md-4 mb-4">
                        <div className="metric-tile">
                            <h3 className="metric-num">50K+</h3>
                            <p className="metric-lbl">Community Members</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="metric-tile">
                            <h3 className="metric-num">003</h3>
                            <p className="metric-lbl">Active Premium Drop Matrix</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* {contactsection} */}

        <section className='get-sec py-5' id="cont">
           <div className='container'>
    <h2 className='sec-title' data-aos="fade-up">Get In Touch</h2>
    <div className='row mt-4'>

      <div className='col-lg-5 col-md-12 mb-4' data-aos="fade-right">
        <div className='contact-info-card mb-3'>
          <div className='info-text'>
            <h5>Epic Vibe</h5>
            <p>Epic Vibe, Chennai, India</p>
          </div>
        </div>

        <div className='contact-info-card mb-3'>
          <div className='info-text'>
            <h5>SUPPORT</h5>
            <p>support@epicvibe.com</p>
          </div>
        </div>

        <div className='contact-info-card'>
          <div className='info-text'>
            <h5>DISCORD</h5>
            <p>discord.gg/epicvibe-cloths</p>
          </div>
        </div>
      </div>

      <div className='col-lg-7 col-md-12' data-aos="fade-left">
        <form className='contact-form-box'>
          <div className='row'>
            <div className='col-md-6 mb-3'>
              <label className='form-label'>YOUR NAME</label>
              <input type='text' className='form-control contact-input' placeholder='Enter Name' required />
            </div>
            <div className='col-md-6 mb-3'>
              <label className='form-label'>EMAIL ADDRESS</label>
              <input type='email' className='form-control contact-input' placeholder='Enter Mail-Id' required />
            </div>
          </div>
          
          <div className='mb-4'>
            <label className='form-label'>MESSAGE / INQUIRY</label>
            <textarea className='form-control contact-input' rows='4' placeholder='How Can We Help You?' required></textarea>
          </div>

          <button type='submit' className='btn contact w-100'>
            MESSAGE
          </button>
        </form>
      </div>

    </div>
  </div>
        </section>

</>

    )
}

export default About;