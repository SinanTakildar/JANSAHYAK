# JanSahayak: A Crowdsourced Civic Issue Reporting System
[Click here for the Installation Guide](INSTALLATION.md)

## 📝 Objectives
* To design a dynamic and responsive web application for citizens to report civic issues.
* To establish a robust API-driven architecture connecting a React frontend with a Django REST Framework backend.
* To utilize a PostgreSQL database for its strong data integrity and geospatial capabilities.
* To perform CRUD (Create, Read, Update, Delete) operations on civic complaint records.
* To implement advanced features like interactive map-based location reporting, AI-powered image analysis for categorization, and AI-driven duplicate detection.
* To create a user-friendly interface with light and dark theme support using Material-UI.

## 🚀 Outcome
After successful completion of this project, the user will be able to:
* **Efficiently report civic issues** like potholes or garbage through a centralized web platform.
* **Create new complaint records** with a title, description, image, and precise GPS location.
* **View all submitted complaints** sorted by priority, with high-priority issues appearing at the top.
* **Visually identify locations** of complaints on an interactive dashboard map.
* **Understand duplicate detection** where repeated reports automatically increase an issue's priority.

## 🛠️ Technology Stack
* **Frontend:** React, Material-UI (MUI), React Leaflet, Axios
* **Backend:** Django, Django REST Framework (DRF)
* **Database:** PostgreSQL
* **AI Services:** OpenAI API (GPT-4o for vision, Embeddings for text similarity)
* **Authentication:** JSON Web Tokens (JWT)

## ⚙️ System Architecture

### Frontend (React)
Built for responsiveness and interactivity:
* **Forms:** For user registration, login, and complaint submission.
* **Map Integration:** Uses `react-leaflet` to allow users to pin exact locations.
* **Dashboard:** Displays complaints in a card-based layout with status indicators.

### Backend (Django REST Framework & PostgreSQL)
* **API-First Design:** Handles logic for receiving requests, processing data, and sending JSON responses.
* **PostgreSQL:** Chosen for ACID compliance and ability to handle complex queries.
* **Geospatial Support:** Stores latitude and longitude for mapping features.

## 🔄 CRUD Operations
1.  **Create (Submit Complaint):** Inserts a new record. The backend uses AI to generate embeddings and check for duplicates before saving.
2.  **Read (View Complaints):** Retrieves records sorted by priority. Data is sent to the frontend for the map and list views.
3.  **Update (Edit Status):** Municipal users can modify a complaint's status (e.g., "Pending" to "Resolved").
4.  **Delete (Remove Complaint):** Admins can remove spam or invalid complaints.

## 🧠 Advanced AI Features
* **Image Categorization:** Uploaded images are analyzed by GPT-4o to automatically tag the issue (e.g., "Pothole", "Garbage").
* **Duplicate Detection:** Text descriptions are converted to vector embeddings. New complaints are compared against existing ones; if a match is found, the existing issue's priority is escalated instead of creating a duplicate.

## 🔒 Security
* **Parameterized Queries:** Prevents SQL injection via Django ORM.
* **JWT Authentication:** Ensures stateless and secure API access.
* **Environment Variables:** Sensitive keys (DB credentials, OpenAI API key) are stored in `.env` files, not in the codebase.

---
*This project demonstrates modern full-stack development principles, integrating a robust relational database with AI-driven logic.*
