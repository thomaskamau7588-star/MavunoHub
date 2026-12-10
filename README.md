
# MavunoHub 

**Growing smarter, harvesting better.**

## Project Overview

MavunoHub is a web-based farming platform designed to help farmers access agricultural information and manage their farming activities more effectively.

The platform brings together crop-growing guides, farm management tools, weather information, market price references, farm planning, and budget tracking in one place.

## Features

- **User Authentication:** Secure account registration and login using Firebase Authentication.
- **Dashboard:** A central dashboard for accessing farming tools and information.
- **Crop Library:** Browse different crops and explore agricultural information.
- **Crop Details:** Learn about planting, soil requirements, climate, watering, fertilizers, pests, diseases, and harvesting.
- **My Farm:** Add, view, edit, and delete farm records.
- **Weather:** Access weather information and farming tips.
- **Market Watch:** View crop prices and sample market price movements.
- **Farm Planner:** Create and manage farming activities.
- **Farm Budget:** Record income and expenses and monitor farming finances.
- **Profile:** View and update personal account information.

## Technologies Used

 Technology - Purpose 

 React - Building the user interface 
 JavaScript - Application functionality 
 Tailwind CSS - Styling and responsive design 
 Firebase Authentication - User registration and login 
 Cloud Firestore - Cloud database and data storage 
 React Router - Application navigation 
 Vite - Development and build tool 
 Open-Meteo API - Weather information 

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- Git
- A Firebase account

### 1. Clone the Repository


git clone https://github.com/thomaskamau7588-star/MavunoHub.git


### 2. Navigate into the Project


cd MavunoHub


### 3. Install Dependencies


npm install


### 4. Configure Firebase

Create a Firebase project and configure the following services:

- Firebase Authentication (enable Email/Password sign-in).
- Cloud Firestore.

Add your Firebase web application configuration to:

`src/firebase/config.js`

Use your own Firebase project credentials when setting up the application.

Never publish Firebase service account private keys or other confidential credentials.

### 5. Run the Development Server


npm run dev


Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

### 6. Build for Production


npm run build


## Screenshots

Screenshots of the application can be added here to demonstrate its main pages and functionality.

Suggested screenshots:

- Landing Page
- Login and Sign Up
- Dashboard
- Crop Library
- My Farm
- Weather
- Market Watch
- Farm Planner
- Farm Budget

## Challenges and Lessons Learned

During development, the project provided practical experience in:

- Building reusable React components.
- Managing application state using React hooks.
- Implementing navigation and protected routes.
- Integrating Firebase Authentication.
- Connecting React applications to Cloud Firestore.
- Performing create, read, update, and delete operations.
- Integrating an external weather API.
- Building responsive user interfaces with Tailwind CSS.
- Using Git and GitHub for version control.

## Future Improvements

- AI-powered farming assistance.
- Live agricultural market prices.
- Additional crop information and growing guides.
- More advanced farming insights and recommendations.

## Project Status

The core MavunoHub features have been developed. Further improvements and integrations are planned.

## Deployment

**Live Application:** To be added after deployment.

**GitHub Repository:**  
https://github.com/thomaskamau7588-star/MavunoHub

## Author

Developed as a React frontend capstone project.

## License

This project is developed for educational purposes.
