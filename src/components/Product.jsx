import '../assets/style/Product.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import "aos/dist/aos.css";
import AOS from 'aos';
import p1 from '../assets/images/p1.jpg';
import p2 from '../assets/images/p2.jpg';
import p3 from '../assets/images/p3.jpg';
import p4 from '../assets/images/p4.jpg';
import p5 from '../assets/images/p5.jpg';
import p6 from '../assets/images/p6.jpg';
import p7 from '../assets/images/p7.jpg';
import p8 from '../assets/images/p8.jpg';
import p9 from '../assets/images/p9.jpg';
import p10 from '../assets/images/p10.jpg';
import p11 from '../assets/images/p11.jpg';
import p12 from '../assets/images/p12.jpg';

function Product () {

    const epproducts = [
    { id: 1, name: "Epic Oversized Hoodie", price: "2,499", para: "Heavyweight premium cotton drop with relaxed shoulder fit architecture.", img: p1 },
    { id: 2, name: "Syntax Error Heavy Tee", price: "1,299", para: "Boxy fit digital culture tee built with dynamic knit design.", img: p2 },
    { id: 3, name: "Cyberpunk Trucker Cap", price: "899", para: "Structured matte texture snapback with embroidered code vector.", img: p3 },
    { id: 4, name: "Matrix Loop Cargo Pants", price: "2,999", para: "Multi-pocket durable nylon tech-wear utility trousers grid.", img: p4 },
    { id: 5, name: "Neural Network Socks", price: "499", para: "Breathable knit structural socks layout with matrix green weave.", img: p5 },
    { id: 6, name: "Null Pointer Bomber Jacket", price: "3,999", para: "Water-resistant thermal insulation drop for street mode.", img: p6 },
    { id: 7, name: "Binary Code Tote Bag", price: "799", para: "Heavy canvas structural space-holder with secure zip lines.", img: p7 },
    { id: 8, name: "Callback Function Tee", price: "1,199", para: "Minimalist layout streetwear t-shirt with screen-printed branding.", img: p8 },
    { id: 9, name: "Infinite Loop Metal Bottle", price: "1,499", para: "Double-walled vacuum insulated flask with matte black tint.", img: p9 },
    { id: 10, name: "Dark Mode Utility Vest", price: "3,499", para: "Tactical performance chest pack matrix with quick-release buckles.", img: p10 },
    { id: 11, name: "Responsive Snapback", price: "999", para: "Classic high-crown headwear with flat brim logic control.", img: p11 },
    { id: 12, name: "Stack Overflow Puffer", price: "4,599", para: "Ultra-warm quilted drop jacket with high-density premium puff matrix.", img: p12 },
];

    return (

<>

<section className='prod-sec py-5'>
   <div className='container'>
        
  <div className='text-center mb-5' data-aos="fade-up">
     <span className="catalog-badge">THE ARCHIVE</span>
     <h2 className="catalog-title">PREMIUM DROPS</h2>
     <p className="catalog-subtitle">Secure your exclusive digital-culture drip before the terminal closes.</p>
  </div>

  <div className='row g-4'>
      {epproducts.map((item)=> (
        <div className='col-12 col-md-4 mb-4' key={item.id} data-aos="fade-up">
            <div className='prod-card card h-100'>
                
             <div className='prod-img-wrapper'>
                <img src={item.img} alt={item.name} className='img-fluid card-imgg' />
             </div>

             <div className='prod-details'>
               <h5 className="product-title">{item.name}</h5>
               <p className='prod-para'>{item.para}</p>
               <div className="price-tag">
                    <span className="current-price">₹{item.price}</span>
                </div>
             </div>

             <button className="btn btn-prod">
             ADD TO CART
             </button>

            </div>
        </div>
      ))}
  </div>

   </div>
</section>

</>

    )
}

export default Product;