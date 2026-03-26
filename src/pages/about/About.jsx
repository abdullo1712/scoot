import React from "react";
import "./About.css";
import About11 from "../../components/about/About11";
import Box from "../../components/box/Box";
import Box1 from "../../components/box/Box1";

function About() {
  return (
    <div className="aboutPages">
      <About11 />
      <div className="container">
        <Box />
        <Box1 />
          <section class="value_section">
            <h1>Our values</h1>
          <div class="value_cards">
            <div class="value_box">
              <img src="/imgs/about1.png" alt="" />
              <div class="number">01</div>
              <h2>Our tech</h2>
              <p>
                We’re using cutting edge technology to drive accessible urban
                transportation forward. Our fully electric scooters are a joy to
                ride!
              </p>
            </div>

            <div class="value_box">
              <img src="/imgs/about2.png" alt="" />
              <div class="number">02</div>
              <h2>Our integrity</h2>
              <p>
                We are fully committed to deliver a great yet safe, sustainable
                micro-mobility experience in every city we serve.
              </p>
            </div>

            <div class="value_box">
              <img src="/imgs/about3.png" alt="" />
              <div class="number">03</div>
              <h2>Our community</h2>
              <p>
                We support every community we serve. All workers are paid a
                living wage based on their location and are Scoot employees.
              </p>
            </div>
          </div>
        </section>
        {/*  */}
        <section class="faqs_section">
  <div class="container">

  
    <h1 class="faqs">FAQs</h1>

    <div class="faqrowone">
      <h2 class="faqtitle">How it works</h2>
      <div class="faqright">

       
        <div class="slectone">
          <div class="selctone_name">
            <h3>How do I download the app?</h3>
            <p>
              To download the Scoot app, you can search “Scoot” in both the App and Google Play stores. 
              An even simpler way to do it would be to click the relevant link at the bottom of this page 
              and you’ll be re-directed to the correct page.
            </p>
          </div>
        </div>

       
        <div class="rowtwo_top">
          <h3>Can I find a nearby Scoots?</h3>
          <p>Yes, you can locate nearby Scoots easily using the map in the app.</p>
        </div>

       
        <div class="rowtop_box">
          <h3>Do I need a license to ride?</h3>
          <p>No, a license is not required for most cities to ride a Scoot.</p>
        </div>

      </div>
    </div>

   
    <div class="faqrowtwo">
      <h2 class="faqtitle">Safe driving</h2>
      <div class="faq_titleright">

        
        <div class="rowrbottom">
          <h3>Should I wear a helmet?</h3>
          <p>
            Yes, please do! All cities have different laws. But we strongly recommend always wearing a helmet 
            regardless of the local laws. We like you and we want you to be as safe as possible while Scooting.
          </p>
        </div>

        <div class="rehulation_title">
          <h3>How about the rules & regulations?</h3>
          <p>All riders must follow local traffic rules. Scoot may have additional regulations per city.</p>
        </div>

       
        <div class="rehulation_title">
          <h3>What if I damage my Scoot?</h3>
          <p>If you damage a Scoot, report it immediately via the app to avoid extra charges.</p>
        </div>

      </div>
    </div>

  </div>
</section>
      </div>
    </div>
  );
}

export default About;
