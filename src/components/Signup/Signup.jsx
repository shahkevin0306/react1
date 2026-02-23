import "./singup.css";
import React, { useEffect , useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";


function Signup() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  


    const handleSignup = () =>{
        localStorage.setItem("name", name); 
        localStorage.setItem("email", email); 
        localStorage.setItem("password", password); 
        localStorage.setItem("isLoggedIn", "true");
        // alert("Signup successful! Your data has been saved to localStorage.");
        navigate("/")

        console.log(name)
        console.log(email)
        console.log(password)
    }





    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);
    const navigate = useNavigate();

        const handleSignInClick = () => {
            navigate("/Signin");
        }   




    return (
        <div className="body">

           
            <div className="container mt-5">
                <div className="row justify-content-center align-items-center" >
                    <div className="col-md-5 d-flex flex-column justify-content-center align-items-center singin" >
                        <h1 className="text1">Create your account</h1>
                        <p>It’s totally free and super easy.</p>

                        <div className="form">
                            <div>
                                 <div className="mb-3">
                                    <label htmlFor="fullName" className="form-label text-white">Full Name</label>
                                    <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Enter your full name" className="form-control" id="fullName" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="Email" className="form-label text-white">Email address</label>
                                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" className="form-control" id="Email" aria-describedby="emailHelp" />
                                    <div id="emailHelp" className="form-text text-white">We'll never share your email with anyone else.</div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="Password" className="form-label text-white">Password</label>
                                    <input value={password} onChange={(e)=> setPassword(e.target.value)} type="password" placeholder="Enter your password" className="form-control" id="Password" />
                                </div>
                               
                                <div className="buttons mt-4 mb-3">
                                    <button type="submit" className="btn btn-primary mt-3" onClick={handleSignup}>Submit</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
             <footer className="footer-section text-white mt-5" data-aos="fade-down">
      <div className="container py-5 mt-5">
        <div className="row gap-4 mt-5">

          {/* Logo + Description */}
          <div className="col-md-4 mb-4">
            <div className="d-flex align-items-center mb-3">
              <div className="logo-box me-2"></div>
              <h4 className="m-0 fw-bold">Startup</h4>
            </div>

            <p className="footer-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Integer lobortis.
            </p>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-4 social-icons">
              <i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-x-twitter"></i>
              <i className="fa-brands fa-youtube"></i>
              <i className="fa-brands fa-linkedin-in"></i>
            </div>
          </div>

          {/* Useful Links */}
          <div className="col-md-2 mb-4">
            <h5 className="footer-title">Useful Links</h5>
            <ul className="list-unstyled footer-links">
              <li>Blog</li>
              <li>Pricing</li>
              <li>About</li>
            </ul>
          </div>

          {/* Terms */}
          <div className="col-md-2 mb-4">
            <h5 className="footer-title">Terms</h5>
            <ul className="list-unstyled footer-links">
              <li>TOS</li>
              <li>Privacy Policy</li>
              <li>Refund Policy</li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-md-3 mb-4">
            <h5 className="footer-title">Support & Help</h5>
            <ul className="list-unstyled footer-links">
              <li>Open Support Ticket</li>
              <li>Terms of Use</li>
              <li>About</li>
            </ul>
          </div>

        </div>
      </div>
    </footer>

        </div>
    )
}

export default Signup;