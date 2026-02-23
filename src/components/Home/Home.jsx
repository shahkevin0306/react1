import "./home.css";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";


function Home() {
    useEffect(() => {
        AOS.init({
            duration: 1000,  // animation speed
            once: true,      // animation happens once
        });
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


    return (
        <div className="body">
         

            <div className="container mt-5">
                <div className="row">
                    <h1 className="text-center mt-5 text-white">Free and Open-Source Next.js <br />Template for Startup & SaaS</h1>
                    <div className="p">
                        <p className="text-center  mt-3">Startup is free Next.js template for startups and SaaS business websites comes with <br />all the essential pages, components, and sections you need to launch a complete <br /> business website, built-with Next 16.x and Tailwind CSS..</p>
                    </div>
                    <div className="buttons d-flex justify-content-center gap-3 mt-4 mb-5">
                        <button className="btn btn-primary px-4">Get Started</button>
                        <button className="btn btn-outline-light px-4">View Demo</button>
                    </div>
                </div>
            </div>
            <div className="mainfeature ">
                <div className="row mt-5">
                    <h1 className="text-center text-white mt-5">Main Features</h1>

                    <div className="p">
                        <p className="text-center mt-3">There are many variations of passages of Lorem Ipsum available <br /> but the majority have suffered alteration in some form.</p>
                    </div>
                </div>
                <div className="d-flex  mt-4  gap-4 icones justify-content-center">
                    <div className="col-md-3 text-white " data-aos="fade-left">
                        <div className="icone1 d-flex justify-content-center align-items-center mt-4">
                            <i className="fa-solid fa-boxes-stacked "></i>
                        </div>
                        <h4 className="mt-4" >Crafted for Startups</h4>
                        <p className="mt-4">Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.</p>
                    </div>
                    <div className="col-md-3 text-white" data-aos="fade-up">
                        <div className="icone1 d-flex justify-content-center align-items-center mt-4">
                            <i className="fa-solid fa-layer-group"></i>

                        </div>
                        <h4 className="mt-4" >High-quality Design</h4>
                        <p className="mt-4">Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.</p>
                    </div>
                    <div className="col-md-3 text-white " data-aos="fade-right">
                        <div className="icone1 d-flex justify-content-center align-items-center mt-4">
                            <i className="fa-solid fa-grip"></i>


                        </div>
                        <h4 className="mt-4">Next.js 16 (Latest)</h4>
                        <p className="mt-4">Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.</p>
                    </div>
                </div>
                <div className="d-flex  mt-5  gap-4 icones justify-content-center">
                    <div className="col-md-3 text-white " data-aos="fade-right">
                        <div className="icone1 d-flex justify-content-center align-items-center mt-4">
                            <i className="fa-solid fa-gear"></i>
                        </div>
                        <h4 className="mt-4" >Tailwind CSS</h4>
                        <p className="mt-4">Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.</p>
                    </div>
                    <div className="col-md-3 text-white " data-aos="fade-down">
                        <div className="icone1 d-flex justify-content-center align-items-center mt-4">
                            <i className="fa-solid fa-clone"></i>


                        </div>
                        <h4 className="mt-4" >Fully Customizable</h4>
                        <p className="mt-4">Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.</p>
                    </div>
                    <div className="col-md-3 text-white " data-aos="fade-left">
                        <div className="icone1 d-flex justify-content-center align-items-center mt-4">
                            <i className="fa-solid fa-arrows-rotate"></i>



                        </div>
                        <h4 className="mt-4" >Free and Open-Source</h4>
                        <p className="mt-4">Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.</p>
                    </div>
                </div>

                <div className="container mt-5">
                    <div className="d-flex mt-5">
                        <div className="col-md-6 text-white   d-flex flex-column   tx" data-aos="fade-right" >
                            <div className="con">
                                <h1>Crafted for Startup, SaaS <br /> and Business Sites.</h1>
                                <p className="text-white mt-5">The main ‘thrust’ is to focus on educating attendees on how to <br /> best protect highly vulnerable business applications with <br /> interactive panel discussions and roundtables.</p>
                            </div>
                            <div className="list d-flex gap-4 mt-5 ">
                                <div className="col-md-5 text-white d-flex flex-column " data-aos="fade-right">
                                    <div className="pq d-flex gap-3">
                                        <div className="icone2 d-flex justify-content-center align-items-center mt-4">
                                            <i className="fa-solid fa-square-check"></i>
                                        </div>
                                        <div className="p mt-4 d-flex  align-items-center con1">
                                            <p className="">Premium quality</p>
                                        </div>
                                    </div>
                                    <div className="pq d-flex gap-3">
                                        <div className="icone2 d-flex justify-content-center align-items-center mt-4">
                                            <i className="fa-solid fa-square-check"></i>
                                        </div>
                                        <div className="p mt-4 d-flex  align-items-center con1">
                                            <p className="">Tailwind CSS</p>
                                        </div>
                                    </div>
                                    <div className="pq d-flex gap-3">
                                        <div className="icone2 d-flex justify-content-center align-items-center mt-4">
                                            <i className="fa-solid fa-square-check"></i>
                                        </div>
                                        <div className="p mt-4 d-flex  align-items-center con1">
                                            <p className="">Use for lifetime</p>
                                        </div>
                                    </div>

                                </div>
                                <div className="col-md-5 text-white d-flex flex-column " data-aos="fade-right">
                                    <div className="pq d-flex gap-3">
                                        <div className="icone2 d-flex justify-content-center align-items-center mt-4">
                                            <i className="fa-solid fa-square-check"></i>
                                        </div>
                                        <div className="p mt-4 d-flex  align-items-center con1">
                                            <p className="">Next.js</p>
                                        </div>
                                    </div>
                                    <div className="pq d-flex gap-3">
                                        <div className="icone2 d-flex justify-content-center align-items-center mt-4">
                                            <i className="fa-solid fa-square-check"></i>
                                        </div>
                                        <div className="p mt-4 d-flex  align-items-center con1">
                                            <p className="">Rich documentation</p>
                                        </div>
                                    </div>
                                    <div className="pq d-flex gap-3">
                                        <div className="icone2 d-flex justify-content-center align-items-center mt-4">
                                            <i className="fa-solid fa-square-check"></i>
                                        </div>
                                        <div className="p mt-4 d-flex  align-items-center con1">
                                            <p className="">Developer friendly</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 text-white mt-5 d-flex  justify-content-center im" data-aos="fade-left">
                            <img src="p.png" alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="container mt-5 mb-5">
                <div className="row">
                    <h1 className="text-white text-center mt-5">What Our Users Says</h1>
                    <p className="text-center mt-3">There are many variations of passages of Lorem Ipsum available <br /> but the majority have suffered alteration in some form.</p>

                    <div className="d-flex im justify-content-center mt-5">


                        <div className="col-md-3 text-white d-flex flex-column  box " data-aos="fade-right">
                            <div className="d-flex flex-column  gap-3">
                                <div className="d-flex gap-2">
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                </div>
                                <div className="con">
                                    “Our members are so impressed. It's intuitive. <br /> It's clean. It's distraction free. If you're building <br /> a community.
                                </div>
                            </div>
                            <div className="d-flex mt-5">
                                <div className="logo d-flex justify-content-center align-items-center">
                                    <img src="l1.png" alt="" />
                                </div>
                                <div className="logoc d-flex flex-column justify-content-center ">
                                    <h5>Musharof Chy</h5>
                                    <p className="text-white">Founder @TailGrids</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 text-white d-flex flex-column   box " data-aos="fade-up">
                            <div className="d-flex flex-column  gap-3">
                                <div className="d-flex gap-2">
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                </div>
                                <div className="con">
                                    “Our members are so impressed. It's intuitive. <br /> It's clean. It's distraction free. If you're building <br /> a community.
                                </div>
                            </div>
                            <div className="d-flex mt-5">
                                <div className="logo d-flex justify-content-center align-items-center">
                                    <img src="l2.png" alt="" />
                                </div>
                                <div className="logoc d-flex flex-column justify-content-center">
                                    <h5>Devid Weilium
                                    </h5>
                                    <p className="text-white">Founder @UIdeck</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 text-white d-flex flex-column  box " data-aos="fade-left">
                            <div className="d-flex flex-column  gap-3">
                                <div className="d-flex gap-2">
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                    <i className="fa-solid fa-star text-warning"></i>
                                </div>
                                <div className="con">
                                    “Our members are so impressed. It's intuitive. <br /> It's clean. It's distraction free. If you're building <br /> a community.
                                </div>
                            </div>
                            <div className="d-flex mt-5">
                                <div className="logo d-flex justify-content-center align-items-center">
                                    <img src="l3.png" alt="" />
                                </div>
                                <div className="logoc d-flex flex-column justify-content-center">
                                    <h5>Lethium Frenci</h5>
                                    <p className="text-white">Founder @Lineicons</p>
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


    );
}
export default Home;