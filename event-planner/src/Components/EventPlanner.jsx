import React, { Component } from 'react';
import './EventPlanner.css';

const EventPlanner = () => {
  return (
    <div className="event-planner-container">
      
      <header>
        <h1>Welcome to my Event Planner</h1>
      </header>
      
      {/* Section describing the purpose of overview of the app */}
      <section className="description">
        {/* Description content goes here*/}
        <p>
          Plan and organize your events effortlessly with Event Planner. From
          birthdays to corporate meetings, we've got you covered.
        </p>
        {/* Primary call-to-action button */}
        <button className="get-started-button">Get Started</button>
      </section>
      
      {/* Section to List or categorize different types of events */}
      <section className="events_categories">
        
        {/* Social Event Types */}
        <ul>
          <h2>Social Events</h2>
          <li>Birthday</li>
          <li>Anniversary</li>
          <li>Wedding</li>
          <li>Baby Showers</li>
          <li>Graduation Parties</li>
          <li>Family Reunions</li>
        </ul>
                
        {/* Entertainment-Based Event Types */}    
        <ul>
          <h2>Entertainment Events</h2>
          <li>Concerts</li>
          <li>Music Festivals</li>
          <li>Film Screening</li>
          <li>Comedy Shows</li>
          <li>Art Exhibitions</li>
          <li>Cultural Events</li>
        </ul>

        {/* Community-Focused Event Types */}  
        <ul>
          <h2>Community Events</h2>
          <li>Fundraising Events</li>
          <li>Charity Galas</li>
          <li>Volunteer Drives</li>
          <li>Neighborhood Block Parties</li>
          <li>Community Festivals</li>
          <li>Cultural Celebrations</li>
        </ul>

      </section>
      
      {/* Section to highlight app features or functionalities */}   
      <section className="features">
        {/* Section Heading */}
        <h2>Features</h2>
        {/* List of Key Platform features */}
        <ul>
          <h2>Easy Event and Creation Management</h2>
          <li>Customizable Event Templates</li>
          <li>Guest List Management</li>
          <li>Real-Time Collaboration</li>
          <li>Reminders and Notifications</li>
        </ul>               
      </section>
      
      {/* Section to showcase user reviews or testimonials */}
      <section className="testimonials">
        {/* Section Heading */}
        <h2>Testimonials</h2>
        {/* Individual Testimonial Block */}
        <div className="testimonials">
          <p>"Event Planner made organizing my wedding a breeze. Highly recommended!"</p>
          <p className="author">- Emily Johnson</p>
        </div>
        {/* Another Testimonial Block */}
        <div className="testimonials">
          <p>"I use Event Planner for all my corporate events. It saves me so much time and effort!"</p>
          <p className="author">- John Smith</p>
        </div>
      </section>
      
      {/* Section to provide contact information or a contact form */}
      <section className="contact">
        {/* Contact content goes here */}
        <h2>Contact Us</h2>
        <form>
          {/* Name input Field */}
          <input type="text" placeholder="Name" />
          {/* Email input Field */}
          <input type="email" placeholder="Email" />
          {/* Message TextArea */}
          <textarea placeholder="Message"></textarea>
          {/* Submit Button */}
          <button className="submit-button">Send</button>
        </form>
      </section>
    </div>
  );
};

export default EventPlanner;
