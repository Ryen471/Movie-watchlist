# 🎬 Movie Watchlist

A movie discovery and watchlist application built with **HTML, CSS, and Vanilla JavaScript**. Search for movies, explore their details, and save your favourites to a personal watchlist.

## 🌐 Live Demo

[Visit Movie Watchlist](https://movie-watchlist-alpha.vercel.app/)

## 📸 Screenshots

### Search results

![Movie search results](screenshots/search-results.png)

### Personal watchlist

![Personal movie watchlist with remove buttons](screenshots/home-and-watchlist.png)

### Personal watchlist

![Personal movie watchlist](screenshots/watchlist.png)

## ✨ Features

- **Movie Search:** Search for movies by title.
- **Movie Details:** View posters, ratings, runtime, genres, and plot summaries.
- **Personal Watchlist:** Add and remove movies from your watchlist.
- **Persistent Storage:** Saves watchlist data using Local Storage.
- **Dynamic Rendering:** Displays movie results dynamically using JavaScript and DOM manipulation.
- **Navigation:** Switch between movie search and your personal watchlist.
- **Responsive Layout:** Designed to work across different screen sizes.
- **Secure API Integration:** Uses a Vercel serverless function to keep the OMDb API key out of frontend code.

## 🛠️ Technologies Used

| Technology    | Purpose                                |
| ------------- | -------------------------------------- |
| HTML5         | Application structure                  |
| CSS3          | Styling and responsive layout          |
| JavaScript    | Application logic and DOM manipulation |
| OMDb API      | Movie search and movie information     |
| Local Storage | Persistent watchlist storage           |
| Vercel        | Hosting and serverless API function    |
| Git & GitHub  | Version control                        |

## 🔌 API Integration

This project uses the [OMDb API](https://www.omdbapi.com/) to retrieve movie information.

- **Movie Search:** Retrieves movies matching the search query.
- **Movie Details:** Retrieves detailed information using the IMDb ID.

API requests are handled through a Vercel serverless function in the `api/` directory. The API key is stored as the `OMDB_API_KEY` environment variable in Vercel instead of being exposed in frontend JavaScript.

## 📂 Project Structure

```text
Movie-watchlist/
│
├── api/
│   └── movie.js
│
├── image/
│   └── movie.jpg
│
├── screenshots/
│   ├── home-and-watchlist.png
│   ├── search-results.png
│   └── watchlist.png
│
├── index.html
├── index.css
├── index.js
├── .gitignore
└── README.md
```

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Ryen471/Movie-watchlist.git
```

### 2. Navigate to the project folder

```bash
cd Movie-watchlist
```

### 3. Install Vercel CLI

```bash
npm install -g vercel
```

### 4. Configure the API key

Create a `.env` file in the project root:

```env
OMDB_API_KEY=your_omdb_api_key
```

Replace `your_omdb_api_key` with your own activated OMDb API key.

### 5. Run the application

```bash
vercel dev
```

Open the local URL provided by Vercel CLI in your browser.

**Note:** Never commit your `.env` file or expose your API key in frontend code.

## 🚀 Deployment

The application is deployed on Vercel and connected to the GitHub repository. New commits pushed to the connected branch can trigger automatic deployments.

## 🎯 What I Learned

- Fetching data from external APIs using `fetch()`.
- Handling asynchronous JavaScript with `async/await`.
- Processing API responses and JSON data.
- Dynamically generating HTML using template literals.
- DOM manipulation and event delegation.
- Using array methods such as `map()`, `filter()`, `find()`, and `some()`.
- Managing application data with arrays and objects.
- Persisting data using Local Storage.
- Creating serverless API endpoints with Vercel.
- Managing environment variables and protecting API keys.
- Deploying a project using GitHub and Vercel.

## 👨‍💻 Author

**Aryan Rawal**

Second-year B.Sc. (CA) student | Aspiring Full-Stack Developer

- GitHub: [@Ryen471](https://github.com/Ryen471)

---

_Built as a hands-on JavaScript project to practise API integration, DOM manipulation, and client-side data management._
