import '../assets/style/Home.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import "aos/dist/aos.css";
import AOS from 'aos';
import pa1 from '../assets/images/pa1.jpg';
import pa2 from '../assets/images/pa2.jpg';
import pa3 from '../assets/images/pa3.jpg';
import pa4 from '../assets/images/pa4.jpg';
import v1 from '../assets/videos/v1.mp4';

function Home () {

const trendingProducts = [
        { id: 1, name: "Phantom Ghost Cargo Vest", price: "2,499", tag: "HOT DROP", img: pa1 },
        { id: 2, name: "Glitch Matrix Windbreaker", price: "1,299", tag: "BEST SELLER", img: pa2 },
        { id: 3, name: "Hex-Logic Urban Beanie", price: "899", tag: "LIMITED", img: pa3 },
        { id: 4, name: "Acid-Neon Tech Runners", price: "2,999", tag: "NEW SEASON", img: pa4 }
    ];

    return (

<>

{/* {herosection} */}

<section className="home-hero-sec d-flex align-items-center">
    <div className="container text-center">
        <span className="hero-badge" data-aos="fade-down">SALE IS NOW LIVE</span>
        <h1 className="hero-main-title" data-aos="zoom-in" data-aos-delay="200">
            ELEVATE YOUR LIFE STYLE
        </h1>
        <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="400">
            Premium heavy-knit streetwear crafted for developers, creators, and boundary pushers. 
        </p>
        <div className="hero-btn-cluster" data-aos="fade-up" data-aos-delay="600">
            <Link to="/product" className="btn btn-hero1">EXPLORE PRODUCTS</Link>
            <Link to="/about" className="btn btn-hero2">OUR STORY</Link>
        </div>
    </div>
</section>

{/* {hero-videosec} */}

<section className='hero-vid py-5'>
   <div className='container'>
       <div className='row'>
         <div className='col-12'>
             <div className='video-hero-frame'>
               <video src={v1} className='prod-video' autoPlay muted loop></video>
             </div>
         </div>
       </div>
   </div>
</section>

{/* {offersec} */}

<section className="culture-banner-sec py-5 text-center" data-aos="fade-up">
    <div className="container">
        <h3 className="culture-text">
            "CODE IS TEMPORARY. VIBE IS ETERNAL."
        </h3>
    </div>
</section>

{/* {trendingsection} */}

    <section className="trending-sec py-5">
        <div className="container">
                    
        <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-badge">CURRENTLY TRENDING</span>
            <h2 className="section-title">THE SELECTION MATRIX</h2>
        </div>

        <div className="row g-4">
            {trendingProducts.map((item) => (
        <div className="col-12 col-md-6 col-lg-3" key={item.id} data-aos="fade-up">
            <div className="trending-card card h-100">
                                    
            <div className="trend-img-wrapper">
                <span className="trend-tag">{item.tag}</span>
                <img src={item.img} alt={item.name} className="img-fluid trend-imgg" />
            </div>

            <div className="trend-details">
                <h5 className="trend-title">{item.name}</h5>
                <div className="trend-price">
                <span className="trend-price">₹{item.price}</span>
                </div>
            </div>

            <Link to="/product" className="btn btn-trend-view">
                Add To Cart
            </Link>

         </div>
    </div>
            ))}
        </div>

     <div className="text-center mt-5" data-aos="fade-up">
        <Link to="/product" className="btn btn-view-all">VIEW ALL PRODUCTS</Link>
     </div>

    </div>
</section>

{/* {aboutsection} */}

<section className='about-sec py-5'>
   <div className='container'>
    <h2 className='section-title'>Our Story</h2>
        <div className='row justify-content-center text-center'>
           <div className='col-12'>
               <div className='about-text mb-5'>
                   <p className='about-p'>
                        At Epic Vibe, we believe streetwear is the ultimate source code of self-expression. 
                        Born out of the intersection of digital culture and high-end street aesthetics, 
                        we engineer heavy-knit apparel designed specifically for developers, digital architects, 
                        and boundary pushers. Every drop is curated to bring pure technical precision into physical style.
                    </p>
               </div>
           </div>

          <button className='about-button' type='submit'><Link className='btn-abt' to="/about">Read More About Us</Link></button>

        </div>
   </div>
</section>

</>

    )
}

export default Home;