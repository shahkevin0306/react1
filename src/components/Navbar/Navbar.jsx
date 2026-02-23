import { useNavigate } from "react-router-dom";
import './Navbar.css';
import { use } from "react";
import React, { useEffect , useState } from "react";
function Navbar(){

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        
        const userStatus = localStorage.getItem("isLoggedIn");
        if (userStatus === "true") {
            setIsLoggedIn(true);
        } 
    }, []);

    

        const navigate = useNavigate();


        const handleSignInClick = () => {
            navigate("/Signin");
          
        }

        const handleSignUpClick = () => {
            navigate("/Signup");
        }

        const handleProfileClick = () => {
            navigate("/Profile");
        }

        const handleLogoutClick = () => {
            // localStorage.setItem("isLoggedIn", "false");
            setIsLoggedIn(false);
            localStorage.removeItem("isLoggedIn");
            navigate("/");
        
        }


    return(
        <>
        
               
            <nav className="navbar navbar-expand-lg custom-navbar sticky-top nav">

                <div className="container d-flex justify-content-between align-items-center">

                    {/* Logo */}
                    <a className="navbar-brand d-flex align-items-center" href="#">
                        <div className="logo-box me-2"></div>
                        <span className="logo-text">Startup</span>
                    </a>

                    {/* Menu */}
                    <ul className="navbar-nav d-flex flex-row gap-4 mx-auto">
                        <li className="nav-item">
                            <a className="nav-link active" href="/">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">About</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Blog</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Support</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Pages</a>
                        </li>
                    </ul>

                    {/* Right Buttons */}
                    <div className="d-flex gap-3">

            {isLoggedIn ? (
                <>
                
<button className="btn btn-primary px-4" onClick={handleProfileClick}>Profile</button>
<button className="btn btn-primary px-4" onClick={handleLogoutClick}>Log out</button>

                </>

            ) : (
   
<>


<button className="btn text-white" onClick={handleSignInClick}>Sign In</button>
                        <button className="btn btn-primary px-4" onClick={handleSignUpClick}>Sign Up</button>
                  
</>

            )}

                              
                        
                    </div>

                </div>
            </nav>
            
        </>

    )
}
export default Navbar;