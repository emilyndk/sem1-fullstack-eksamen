import "./App.css";
import "./index.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import MainLayout from "./layouts/MainLayout.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import FilmDetailPage from "./pages/FilmDetailPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import WatchPage from "./pages/WatchPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ActorPage from "./pages/ActorPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/films/:filmId" element={<FilmDetailPage />} />
          <Route path="/actors/:actorId" element={<ActorPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Watch siden skal ikke baseres på mainlayout */}
        <Route path="/watch/:filmId" element={<WatchPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
