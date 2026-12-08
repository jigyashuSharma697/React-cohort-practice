import React from "react";
import './Hero.scss'


const Hero = () => {
  return (
    <section className="hero-wrapper">
        <div className="hero-card">
            <div className="hero-content">
                <h1>Unleash Your Inner Champion Today. <br />All In One Place.</h1>
                <p>
                    Join the ultimate tennis exprience - Where passion meets performance, <br />and every swing brings your closer to victory.
                </p>
                <button className="cta-btn">Start your own journey</button>
            </div>

            <div className="hero-footer">
                <div className="left-badge"><span>Train with real professionals. <br />Get the real results.</span>
                
                <div className="avatars">
                    <img src="https://i.pravatar.cc/60?img=11" alt="Coach 1" />
              <img src="https://i.pravatar.cc/60?img=32" alt="Coach 2" />
              <img src="https://i.pravatar.cc/60?img=12" alt="Coach 3" />
            </div></div>
            <div className="social-links">
                <a href="#instagram">Instagram ↗</a>
            <a href="#facebook">Facebook ↗</a>
            <a href="#tiktok">Tik Tok ↗</a>
            </div>
            </div>
        </div>
    </section>
  )
}

export default Hero