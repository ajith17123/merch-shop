import '../assets/style/Signup.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import "aos/dist/aos.css";
import AOS from 'aos';

function Signup () {

    return (

<>

<div className="login-box">
  <p>Signup</p>
  <form>
    <div className="user-box">
      <input required="" name="" type="text"/>
      <label>Email</label>
    </div>
    <div className="user-box">
      <input required="" name="" type="text"/>
      <label>Mobile No</label>
    </div>
    <div className="user-box">
      <input required="" name="" type="password"/>
      <label>Password</label>
    </div>
    <div className="user-box">
      <input required="" name="" type="password"/>
      <label>Confirm Password</label>
    </div>
    <a href="#">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      Submit
    </a>
  </form>
  <p>Already have an account? <Link to="/login" className="a2">Log In!</Link></p>
</div>


</>

    )
}

export default Signup;