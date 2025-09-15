# Movie App

## Description

This is a simple movie application built with React and Vite that allows users to search for movies and view trending movies. It uses the TMDB API to fetch movie data and Appwrite to store trending movies.

## Features

*   **Movie Search:** Users can search for movies by title.
*   **Trending Movies:** Displays a list of trending movies fetched from Appwrite.
*   **Responsive Design:** The application is designed to be responsive and work on different screen sizes.
*   **Loading State:** Displays a spinner while fetching data.
*   **Error Handling:** Displays error messages when there are issues fetching data.

## Technologies Used

*   **React:** A JavaScript library for building user interfaces.
*   **Vite:** A build tool that provides a fast and optimized development experience.
*   **Appwrite:** A backend-as-a-service platform for building web, mobile, and Flutter apps.
*   **TMDB API:** The Movie Database API for fetching movie data.
*   **Tailwind CSS:** A utility-first CSS framework for styling the application.
*   **react-use:** A collection of essential React hooks.

## Installation

1.  Clone the repository:

    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:

    ```bash
    cd movie-app
    ```
3.  Install the dependencies:

    ```bash
    npm install
    ```
4.  Create a `.env` file in the project root and add the following environment variables:

    ```
    VITE_TMDB_API_KEY=<your_tmdb_api_key>
    VITE_APPWRITE_PROJECT_ID=<your_appwrite_project_id>
    VITE_APPWRITE_DATABASE_ID=<your_appwrite_database_id>
    VITE_APPWRITE_COLLECTION_ID=<your_appwrite_collection_id>
    ```

    Replace the placeholders with your actual API keys and Appwrite credentials.
5.  Set up Appwrite:

    *   Create a new project in Appwrite.
    *   Create a database with the ID specified in `VITE_APPWRITE_DATABASE_ID`.
    *   Create a collection with the ID specified in `VITE_APPWRITE_COLLECTION_ID`.
    *   Add the following attributes to the collection:
        *   `searchTerm` (String)
        *   `count` (Number)
        *   `movie_id` (Number)
        *   `posted_url` (String)

## Usage

1.  Start the development server:

    ```bash
    npm run dev
    ```
2.  Open your browser and navigate to `http://localhost:5173` (or the URL provided by Vite).

## API Reference

### TMDB API

The application uses the following TMDB API endpoints:

*   `/search/movie?query={query}`: Searches for movies by title.
*   `/discover/movie?sort_by=popularity.desc`: Gets a list of popular movies.

### Appwrite API

The application uses the following Appwrite API endpoints:

*   `database.listDocuments()`: Lists documents in a collection.
*   `database.createDocument()`: Creates a new document in a collection.
*   `database.updateDocument()`: Updates an existing document in a collection.

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

## License

[MIT](https://opensource.org/license/mit/)
