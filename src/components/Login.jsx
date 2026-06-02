import '../assets/style/Login.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import "aos/dist/aos.css";
import AOS from 'aos';

function Login () {

    return (

<>


<div className="login-box">
  <p>Login</p>
  <form>
    <div className="user-box">
      <input required="" name="" type="text"/>
      <label>Email</label>
    </div>
    <div className="user-box">
      <input required="" name="" type="password"/>
      <label>Password</label>
    </div>
    <a href="#">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      Submit
    </a>
  </form>
  <p>Don't have an account? <Link to="/signup" className="a2">Sign up!</Link></p>
</div>

</>

    )
}

export default Login;