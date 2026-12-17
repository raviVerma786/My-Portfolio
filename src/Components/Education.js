import "./EducationStyle.css"
import React from 'react'

const Education = () => {
  return (
    <div className="educationContainer">
        <h1 >EDUCATION</h1>
        <div className="educationContent">
            <div className="btech">
                <h2>Graduation</h2>
                 <p>I have completed my B.Tech in Information Technology from <strong>Harcourt Butler Technical University, Kanpur</strong> (2020 - 2024) with a CGPA of <strong>8.64</strong>.</p>
            </div>
            <div className="intermediate">
                <h2>Intermediate</h2>
                <p>I have completed my intermediate from <strong>Govt. Jubilee Inter College, Gorakhpur </strong>and scored <strong>85.4% </strong>aggregate percentage.</p>
            </div>
            <div className="highschool">
                <h2>Highschool</h2>
                <p>I have completed my highschool from <strong>Shri Shiv Shankar Singh Public Higher Secondary School, Maharajganj </strong>and scored <strong>91.2% </strong>aggregate percentage.</p>
            </div>
        </div>
    </div>
  )
}

export default Education
