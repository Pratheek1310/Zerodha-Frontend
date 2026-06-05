import React from "react";

function Hero() {
  return (
    <section className="supportHero">
      
      {/* Top Bar */}
      <div className="supportWrapper">
        <h5>Support Portal</h5>
        <a href="#" className="link">Track Tickets</a>
      </div>

      {/* Main Content */}
      <div className="supportContainer">
        
        {/* Left */}
        <div className="left">
          <h2>
            Search for an answer or browse help topics to create a ticket
          </h2>

          <input
            type="text"
            placeholder="Eg: how do i activate F&O, why is my order getting rejected..."
          />

          <div className="quickLinks">
            <a href="#" className="link">Track account opening</a>
            <a href="#" className="link">Track segment activation</a>
            <a href="#" className="link">Intraday margins</a>
            <a href="#" className="link">Kite user manual</a>
          </div>
        </div>

        {/* Right */}
        <div className="right">
          <h4>Featured</h4>
          <ol>
            <li>
              <a href="#" className="link singleLine">
                Current Takeovers and Delisting - January 2026
              </a>
            </li>
            <li>
              <a href="#" className="link singleLine">
                Latest Intraday leverages - MIS & CO
              </a>
            </li>
          </ol>
        </div>

      </div>
    </section>
  );
}

export default Hero;