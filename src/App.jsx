import './App.css';

import { FaEnvelope, FaLock } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

function App() {
  return (
    <div className="container">
      <div className="left-side">
       <img src="./public/task311.png" alt="Ready" className="gif-intro" />
      </div>
      <div className="right-side">
        <form className="login-form">
          <h2>Welcome Back </h2>
        <p className='pp'>sign in to your account</p>
          <label>Email</label>
        
    <div className="input-group">
    <FaEnvelope className="icon" />
    <input type="email" placeholder="Enter your email" />
      </div>
          <label>Password</label>
          <div className="input-group">
  <FaLock className="icon" />
  <input type="password" placeholder="Enter your password" />
</div>
          <div className="forgot-password">
            <a href="#">Forgot your password?</a>
          </div>

          <button type="submit">Sign in</button>
          <p>    ________________or________________</p>
          

         <button className="google-signin">
  <FcGoogle className="icon" />
  Sign in with Google
</button>


          <p className="signup-text">
            Don't have an account? <a href="#">Sign up</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default App;





