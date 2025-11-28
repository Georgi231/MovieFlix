# 🎬 MovieFlix - Movie Discovery App

MovieFlix este o aplicație modernă de tip **Single Page Application (SPA)** construită cu **React**, care permite utilizatorilor să descopere cele mai populare filme ale momentului și să caute titluri specifice.

Aplicația consumă date în timp real folosind **TMDB (The Movie Database) API**.

## ✨ Funcționalități Principale

- **Live Data:** Afișează filmele populare actualizate automat via API.
- **Search Functionality:** Căutare instantanee a filmelor după titlu.
- **Trailer Integration:** Click pe orice film pentru a deschide automat trailer-ul oficial pe YouTube.
- **Responsive Design:** Interfață adaptabilă (CSS Grid) care arată bine pe Desktop și Mobile.
- **Error Handling:** Gestionarea erorilor de rețea sau de API (previne "ecranul alb").

## 🛠️ Tehnologii Folosite

| Categorie | Tehnologie | Descriere |
| :--- | :--- | :--- |
| **Framework** | ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) | Librăria principală pentru interfață |
| **Build Tool** | ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) | Pentru performanță și dezvoltare rapidă |
| **API** | ![TMDB](https://img.shields.io/badge/TMDB_API-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=white) | Sursa externă de date (Filme, Postere, Rating) |
| **Styling** | ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) | CSS Grid & Flexbox pentru layout |

Principalele concepte aplicate:
- **Consumarea API-urilor REST:** Utilizarea `fetch` pentru a face request-uri GET către TMDB.
- **React Hooks:** Folosirea `useEffect` pentru apeluri asincrone și `useState` pentru stocarea filmelor.
- **Conditional Rendering:** Afișarea stărilor de încărcare sau eroare.
- **API Keys:** Gestionarea cheilor de acces pentru servicii third-party.

## 🚀 Cum să rulezi proiectul local

1.  Clonează acest repository.
2.  Instalează dependențele:
    ```bash
    npm install
    ```
3.  Obține o cheie API gratuită de la [TheMovieDB](https://www.themoviedb.org/).
4.  Pornește serverul de dezvoltare:
    ```bash
    npm run dev
    ```
