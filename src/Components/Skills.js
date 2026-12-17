import "./SkillsStyle.css";
import React from 'react'

const skillGroups = [
  {
    title: "Data & ML Libraries",
    skills: ["Pandas", "NumPy", "SciPy", "Matplotlib", "Seaborn", "Plotly", "Scikit-learn", "XGBoost", "LightGBM", "SHAP"]
  },
  {
    title: "Languages",
    skills: ["Python", "SQL", "C++", "JavaScript", "HTML/CSS"]
  },
  {
    title: "Modeling & GenAI",
    skills: ["Machine Learning", "NLP", "LLM Fine-Tuning & Evaluation", "RAG", "Prompt Engineering"]
  },
  {
    title: "Cloud & Tools",
    skills: ["AWS S3", "Firebase", "Docker", "Flask", "Streamlit Cloud", "Git/GitHub", "Google Cloud Workstation"]
  },
  {
    title: "Development & Fundamentals",
    skills: ["React.js", "Node.js", "Bootstrap", "Data Structures & Algorithms", "OOP", "DBMS", "OS"]
  }
];

const Skills = () => {
  return (
    <div>
        <h1 id="skillHeading">SKILLS</h1>
        {skillGroups.map((group) => (
          <div className="skillGroup" key={group.title}>
            <h2 className="skillGroupTitle">{group.title}</h2>
            <div className="skillsContainer">
              {group.skills.map((skill) => (
                <div className="skill" key={skill}>{skill}</div>
              ))}
            </div>
          </div>
        ))}
    </div>
  )
}

export default Skills
