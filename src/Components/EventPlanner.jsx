import React from "react";
import "./EventPlanner.css"; // Import CSS file for styling

const EventPlanner = () => {
  return (
    <div className="event-planner-container">
      <header>
        <h1>Welcome to Event Planner</h1>
      </header>
      <section className="description">
        <p>
          Plan your perfect event with ease — from small gatherings to grand
          celebrations, we’ll help you every step of the way.
        </p>
        <button className="get-started-button">Get Started!</button>
      </section>
      <section className="events_categories">
        <ul>
          <h2>Wedding Events:</h2>
          <li>Engagement Party</li>
          <li>Bridal Shower</li>
          <li>Ceremony</li>
          <li>Reception</li>
        </ul>

        <ul>
          <h2>Corporate Events:</h2>
          <li>Conferences</li>
          <li>Team Building</li>
          <li>Product Launch</li>
          <li>Workshops</li>
        </ul>

        <ul>
          <h2>Birthday Parties:</h2>
          <li>Kids Birthday</li>
          <li>Sweet Sixteen</li>
          <li>Milestone Celebrations</li>
          <li>Surprise Parties</li>
        </ul>
      </section>
      <section className="features">
        <h2>Features:</h2>

        <ul>
          <li>Customizable Event Themes</li>
          <li>Guest List Management</li>
          <li>Online Invitations & RSVP Tracking</li>
          <li>Venue Selection Assistance</li>
          <li>Budget Planning Tools</li>
          <li>On-site Coordination</li>
        </ul>
      </section>
      <section className="testimonials">
        <h2>Testimonials</h2>
        <div className="testimonial">
          <p>"The team made our wedding stress-free and unforgettable!"</p>
          <p>
            <strong>- Maria Santos</strong>
          </p>
        </div>
        <div className="testimonial">
          <p>
            "Excellent service! They handled everything for our company event
            perfectly."
          </p>
          <p>
            <strong>- John Reyes</strong>
          </p>
        </div>
      </section>
      <section className="contact">
        <h2>Contact Us</h2>
        <form>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <textarea placeholder="Message"></textarea>
            <button className="submit-button">Send</button>
        </form>
      </section>
    </div>
  );
};

export default EventPlanner;
