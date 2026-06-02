import '../assets/style/Footer.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import "aos/dist/aos.css";
import AOS from 'aos';

function Footer () {

const currentYear = new Date().getFullYear();

    return (
        <footer className="epic-footer">
            <div className="container">
                <div className="row footer-top-row align-items-center mb-5">
                    <div className="col-lg-6 col-md-12 mb-4" data-aos="fade-up">
                        <h2 className="footer-brand">EPIC VIBE</h2>
                        <p className="footer-tagline">Elevating streetwear culture with exclusive premium drops. Secure your drip before it vanishes.</p>
                    </div>
                    <div className="col-lg-6 col-md-12" data-aos="fade-up" data-aos-delay="100">
                        <div className="footer-newsletter">
                            <h5>JOIN EPIC VIBE</h5>
                            <form className="d-flex gap-2">
                                <input type="email" className="form-control footer-input" placeholder="Enter email" required />
                                <button type="submit" className="btn footer-btn">JOIN</button>
                            </form>
                        </div>
                    </div>
                </div>

                <hr className="footer-divider" />

                <div className="row footer-links-row py-4">
                    <div className="col-lg-3 col-md-6 mb-4">
                        <h6 className="links-header">SHOP COLLECTIONS</h6>
                        <ul className="footer-links-list">
                            <li><Link className='f-text' to="/product">Oversized Hoodies</Link></li>
                            <li><Link className='f-text' to="/product">Graphic Tees</Link></li>
                            <li><Link className='f-text' to="/product">Tech Accessories</Link></li>
                            <li><Link className='f-text' to="/product">Limited Drops</Link></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6 mb-4">
                        <h6 className="links-header">SUPPORT CENTER</h6>
                        <ul className="footer-links-list">
                            <li><Link className='f-text' to="/">Order Tracking</Link></li>
                            <li><Link className='f-text' to="/">Shipping & Returns</Link></li>
                            <li><Link className='f-text' to="/">Sizing Guide</Link></li>
                            <li><Link className='f-text' to="/">FAQ Systems</Link></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6 mb-4">
                        <h6 className="links-header">COMPANY INFO</h6>
                        <ul className="footer-links-list">
                            <li><Link className='f-text' to="/about">Our Story</Link></li>
                            <li><NavHashLink className='f-text' to="/about#cont">Contact Hub</NavHashLink></li>
                            <li><Link className='f-text' to="/">Careers</Link></li>
                            <li><Link className='f-text' to="/">Privacy Policy</Link></li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <h6 className="links-header">OFFICIAL HANDLES</h6>
                        <p className="social-description">Follow us for exclusive back-stage designs leaking codes.</p>
                        <div className="social-links-cluster d-flex justify-content-center gap-3">
                            <a href="#instagram" className="social-icon-link"><i className="bi bi-instagram"></i></a>
                            <a href="#twitter" className="social-icon-link"><i className="bi bi-twitter"></i></a>
                            <a href="#discord" className="social-icon-link"><i className="bi bi-discord"></i></a>
                            <a href="#youtube" className="social-icon-link"><i className="bi bi-youtube"></i></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom text-center pt-4">
                    <p className="copyright-text">&copy; {currentYear} Epic Vibe Merchandise Node. Built with custom interactive stacks.</p>
                </div>
            </div>
        </footer>

    )
}

export default Footer;