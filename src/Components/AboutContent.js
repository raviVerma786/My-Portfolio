import { Link } from "react-router-dom";
import "./AboutContentStyle.css";
import React from 'react';
import React1 from "../Images/react1.jpg";
import React2 from "../Images/react2.webp";

const AboutContent = () => {
  return (
    <div className="about">
        <div className="left">
            <h1>Who am I ?</h1>
            <p>I am a data professional with 2+ years of experience in machine learning, data analysis and LLM training and evaluation. I use SQL to prepare data and Python to build, evaluate and explain predictive models, and I have hands-on knowledge of Generative AI, RAG and prompt engineering. I have a strong foundation in data structures and algorithms, with experience leading a team of 12 and delivering quality work on tight deadlines. I am looking to grow in the data science field.</p>
            <Link to="/contact">
                <button className="btn">
                    Contact
                </button>
            </Link>
        </div>
        <div className="right">
            <div className="img-container">
                <div className="img-stack top">
                    <img src={React1} className="img" alt="true" />
                </div>
                <div className="img-stack bottom">
                    <img src={React2} className="img" alt="true" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutContent;
