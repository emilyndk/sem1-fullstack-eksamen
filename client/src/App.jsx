import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import MainLayout from "./layouts/MainLayout.jsx";
import {
  FilmDetailPage,
  ActorPage,
  HomePage,
  LoginPage,
  SignupPage,
  ProfilePage,
  WatchPage,
  NotFoundPage,
} from "./pages";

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
