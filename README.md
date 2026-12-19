# Ravi Verma | Portfolio

My personal portfolio website, built with React. It introduces me, shows my work experience, projects and skills, and lets visitors get in touch.

**Live site:** https://chimerical-kulfi-958af5.netlify.app/

![Home page of the portfolio](src/Images/project4.png)

## What's on the site

| Page | What it shows |
|---|---|
| **Home** | A short introduction, a button to open my resume, and a button to get in touch |
| **Projects** | A card for each project, with links to the live app and its source code |
| **About** | My professional summary, work experience, education and skills |
| **Contact** | Email and WhatsApp links, and a contact form that sends messages through EmailJS |

Every page ends with a footer that has my coding profiles (LeetCode, GeeksforGeeks, Coding Ninjas) and social links.

## Featured projects

- **Customer Churn Prediction**: predicts which telecom customers are likely to leave. It uses XGBoost (about 0.83 ROC-AUC) with SHAP explanations, in an interactive Streamlit dashboard.
  [Live app](https://customer-churn-prediction-my-app.streamlit.app/) · [Code](https://github.com/raviVerma786/customer-churn-prediction-system)
- **Food Delivery ETA Predictor**: predicts how long a food delivery will take, using a leak-proof scikit-learn pipeline. Gradient Boosting gets within 3.6 minutes on average (R² 0.91).
  [Live app](https://delivery-eta.onrender.com/) · [Code](https://github.com/raviVerma786/food-delivery-eta)

All projects are on the site's **Projects** page.

## Built with

- [React 18](https://react.dev/), set up with Create React App
- [React Router](https://reactrouter.com/) for moving between pages
- [EmailJS](https://www.emailjs.com/) for the contact form
- [React Icons](https://react-icons.github.io/react-icons/) for the icons
- Plain CSS, with one stylesheet per component

## Run it on your computer

You need [Node.js](https://nodejs.org/) installed. In the project folder, run:

```bash
npm install
npm start
```

Then open http://localhost:3000. The page reloads when you change a file.

## Build and deploy

```bash
npm run build
```

This creates a `build` folder with the finished site. The site is hosted on Netlify: either upload the `build` folder on the site's **Deploys** page, or link this repository in Netlify with the build command `npm run build` and the publish directory `build`, so every push to `main` goes live automatically.

The file `public/_redirects` tells Netlify to serve the app for every address, so pages like `/about` also work when opened directly or refreshed.

## Where to change the content

| To change | Edit this file |
|---|---|
| Projects | `src/Components/WorkCardData.js` (screenshots go in `src/Images`) |
| Work experience | `src/Components/Experience.js` |
| Education | `src/Components/Education.js` |
| Skills | `src/Components/Skills.js` |
| Summary ("Who am I?") | `src/Components/AboutContent.js` |
| Resume link | `src/Components/HeroImg.js` |
| Footer and contact details | `src/Components/Footer.js` and `src/Components/Form.js` |

## Project structure

```
public/           index.html, icons and the Netlify _redirects file
src/
  App.js          the routes for the four pages
  Routes/         the pages: Home, Project, About and Contact
  Components/     the sections of each page, each with its own CSS file
  Images/         project screenshots and other pictures
```

## Contact

- LinkedIn: https://www.linkedin.com/in/ravi-verma-708926164/
- GitHub: https://github.com/raviVerma786
