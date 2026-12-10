
# MavunoHub 

**Growing smarter, harvesting better.**

MavunoHub is a web-based farming platform designed to help farmers access useful agricultural information and manage their farming activities more effectively.

The platform provides crop-growing guides, farm management tools, weather information, market price references, farm planning, and budget tracking.

## Features

- **User Authentication:** Farmers can create accounts, log in, and manage their profiles.
- **Dashboard:** Provides farmers with a central place to access platform features.
- **Crop Library:** Browse different crops and access useful agricultural information.
- **Crop Details:** View crop-growing guides, including planting, soil requirements, watering, pests, diseases, and harvesting.
- **My Farm:** Add, view, edit, and delete farm records.
- **Weather:** Access weather information and farming tips.
- **Market Watch:** View sample crop prices and market price changes.
- **Farm Planner:** Create and manage farming activities.
- **Farm Budget:** Record income and expenses and track farming finances.
- **Profile:** View and update personal account information.

## Technologies Used

- React
- JavaScript
- Tailwind CSS
- Firebase Authentication
- Cloud Firestore
- React Router
- Vite
- Open-Meteo API

## Getting Started

Follow these steps to run MavunoHub locally.

### 1. Clone the Repository


git clone https://github.com/thomaskamau7588-star/MavunoHub.git


### 2. Navigate into the Project Folder


cd MavunoHub


### 3. Install Dependencies


npm install


### 4. Configure Firebase

Create a Firebase project and configure:

- Firebase Authentication with Email/Password sign-in enabled.
- Cloud Firestore database.

Add your Firebase web app configuration to:


src/firebase/config.js


Use your own Firebase project configuration. Do not publish private service account credentials or other secrets.

### 5. Start the Development Server

npm run dev


Open the local URL displayed in your terminal, usually:

http://localhost:5173


## Important Notes

- Firebase is used for user authentication and cloud data storage.
- Weather information is retrieved using the Open-Meteo API.
- Market Watch currently uses sample market price data and does not yet provide live market prices.
- Firebase configuration must be supplied using your own project credentials.

## Future Improvements

- AI-powered farming assistance.
- Live agricultural market prices.
- Additional crop guides.
- More advanced farming insights and recommendations.

## Author

**MavunoHub** — A React frontend capstone project focused on providing useful digital farming tools.

## License

This project is developed for educational purposes.
