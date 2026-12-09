import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const mockHorrorFilms = [
  { id: 1, title: "Film One", image: "/images/films/blue-exorcist-the-movie.jpg" },
  { id: 2, title: "Film Two", image: "/images/films/joker.jpg" },
  { id: 3, title: "Film Three", image: "/images/films/spider-man-far-from-home.jpg" },

]

function FilmCard({ film }) {
  return (
    <div
      className="film-card"
      style={{
        width: "220px",
        height: "130px",
        flexShrink: 0,
      }}
    >
      <img
        src={film.image}
        alt={film.title}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "8px",
          display: "block",
        }}
      />
    </div>
  )
}

function App() {
  return (
    <div>
      <h2>Horror</h2>
      <div
        style={{
          display: "flex",
          gap: "12px",
          overflowX: "auto",
          paddingBottom: "8px",
        }}
      >
        {mockHorrorFilms.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </div>
  )
}

export default App