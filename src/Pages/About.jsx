import React from "react";
// import index.css from ""
{/* <link rel="stylesheet" href="/src/index.css" /> */ }
const About = () => {
    return (
        <div>
            <div >
                <center>
                    <p>We build innovative products & solutions that deliver unparalleled convenience to urban consumers.
                        The best part? Every bit of your work at Swiggy will help elevate the lives of our users across India.</p>
                    <h2 className="text-3xl font-bold" >Where Do You  Belong?</h2>
                </center>
            </div>
            <div className="Images">
                <div className="imgchild">
                    <img src="https://careers.swiggy.com/assets/img/icons/ic_1.png" alt="" />
                    <div className="imgcontent">
                        <h3  >TECHNOLOGY</h3>
                        <button>Explore</button>
                    </div>
                </div>
                <div className="imgchild">
                    <img src="https://careers.swiggy.com/assets/img/icons/ic_2.png" alt="" />
                    <div className="imgcontent">
                        <h3>BUSINESS</h3>
                        <button>Explore</button>
                    </div>
                </div>
                <div className="imgchild">
                    <img src="https://careers.swiggy.com/assets/img/icons/ic_3.png" alt="" />
                    <div className="imgcontent">
                        <h3>CLOUD KITCHEN</h3>
                        <button>Explore</button>
                    </div>
                </div>
                <div className="imgchild">
                    <img src="https://careers.swiggy.com/assets/img/icons/ic_4.png" alt="" />
                    <div className="imgcontent">
                        <h3>CUSTOMER CARE</h3>
                        <button>Explore</button>
                    </div>
                </div>
                <div className="imgchild">
                    <img src="https://careers.swiggy.com/assets/img/icons/ic_6.png" alt="" />
                    <div className="imgcontent">
                        <h3>CAMPUS</h3>
                        <button>Explore</button>
                    </div>
                </div>
                <div className="imgchild">
                    <img src="https://careers.swiggy.com/assets/img/icons/ic_6.png" alt="" />
                    <div className="imgcontent">
                        <h3>CORPORATE SUPPORT FUNCTIONS</h3>
                        <button>Explore</button>
                    </div>
                </div>

            </div>
            <div className="">
                <center><h1 className="text-3xl font-bold">
                    Featureed Jobs
                </h1>
                </center>

            </div>
        </div>
    )
}
export default About