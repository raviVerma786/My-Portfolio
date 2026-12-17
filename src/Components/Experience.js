import "./ExperienceStyle.css";
import React from 'react';

const experiences = [
  {
    company: "Turing Global India Private Limited",
    role: "Delivery Data Analyst",
    dates: "June 2024 - December 2026",
    location: "Remote",
    points: [
      "Fine-tuned and evaluated 4+ enterprise LLMs by analyzing 500+ multimodal conversations and creating high-quality training data with SQL, Pandas, NumPy, Matplotlib, and Seaborn for data processing and evaluation, improving accuracy and coherence by up to 25%.",
      "Promoted to Pod Lead of a 12-member team supporting AI programs for Google, xAI, Apple, and Meta, and maintained 95% QA agreement on datasets used for continuous model training."
    ]
  },
  {
    company: "Ninja Monk Labs",
    role: "Software Engineer - Intern",
    dates: "April 2024 - May 2024",
    location: "Najibabad, Uttar Pradesh, India",
    points: [
      "Architected AWS S3 storage infrastructure for Mintix platform, ensuring scalable and secure data access.",
      "Optimized data management pipelines, enhancing storage efficiency and reducing retrieval overhead for production platform operations."
    ]
  }
];

const Experience = () => {
  return (
    <div className="experienceContainer">
      <h1>EXPERIENCE</h1>
      <div className="experienceContent">
        {experiences.map((job) => (
          <div className="experienceCard" key={job.company}>
            <div className="experienceHeader">
              <h2>{job.company}</h2>
              <span className="experienceDates">{job.dates}</span>
            </div>
            <div className="experienceSubHeader">
              <h3>{job.role}</h3>
              <span>{job.location}</span>
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience
