import "./App.css";
import { useState, useEffect } from "react";
import ReactPlayer from "react-player";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaSearch,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaPause,
  FaPlay,
} from "react-icons/fa";

type Slide = {
  title: string;
  desc: string;
  video: string;
};

const slides: Slide[] = [
  {
    title: "Innovation Through Technology",
    desc: "Discover how Ramen Group builds the future",
    video: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
  },
  {
    title: "Design That Inspires",
    desc: "Japanese precision meets global creativity",
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
  },
  {
    title: "Sustainable Future",
    desc: "Creating eco-friendly solutions worldwide",
    video: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
  },
];

// 👉 extract youtube thumbnail
const getThumbnail = (url: string) => {
  const id = url.split("v=")[1];
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
};

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [modalVideo, setModalVideo] = useState<string | null>(null);
  const [lang, setLang] = useState<"en" | "jp">("en");

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearTimeout(timer);
  }, [current, autoPlay]);

  return (
    <div className={`app ${searchOpen ? "blurred" : ""}`}>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">RAMEN GROUP</div>

        <nav>
          {[
            "Businesses & Products",
            "About Ramen Group",
            "Technology",
            "Sustainability",
            "Design",
            "Employees/Careers",
            "Investor Relations",
          ].map((item) => (
            <div key={item} className="menu-item">
              {item}
              <div className="dropdown">
                <a href="#">Sub Link 1</a>
                <a href="#">Sub Link 2</a>
                <a href="#">Sub Link 3</a>
              </div>
            </div>
          ))}
          <a href="/contact" className="contact">
            Contact Us
          </a>
        </nav>

        <div className="search-area">
          {!searchOpen ? (
            <FaSearch onClick={() => setSearchOpen(true)} />
          ) : (
            <FaTimes onClick={() => setSearchOpen(false)} />
          )}
        </div>
      </header>

      {/* SEARCH BAR */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="search-bar"
            initial={{ height: 0 }}
            animate={{ height: 120 }}
            exit={{ height: 0 }}
          >
            <div className="search-input">
              <input placeholder="Search..." />
              <FaSearch />
              <button onClick={() => setSearchOpen(false)}>Cancel</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CAROUSEL */}
      <section className="carousel">
        {/* background thumbnail */}
        <div
          className="glass-bg"
          style={{
            backgroundImage: `url(${getThumbnail(slides[current].video)})`,
          }}
        />

        {/* arrows */}
        <FaChevronLeft
          className="arrow left"
          onClick={() =>
            setCurrent((current - 1 + slides.length) % slides.length)
          }
        />
        <FaChevronRight
          className="arrow right"
          onClick={() => setCurrent((current + 1) % slides.length)}
        />

        {/* text */}
        <div className="slide-content">
          <h2 onClick={() => (window.location.href = "/detail")}>
            {slides[current].title}
          </h2>
          <p>{slides[current].desc}</p>
        </div>

        {/* pagination */}
        <div className="pagination">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`dot ${i === current ? "active" : ""}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>

        {/* progress */}
        {autoPlay && (
          <div className="progress">
            <div key={current} className="bar" />
          </div>
        )}

        {/* pause/play */}
        <button
          className="pause"
          onClick={() => setAutoPlay((p) => !p)}
        >
          {autoPlay ? <FaPause /> : <FaPlay />}
        </button>

        {/* click to open video */}
        <div
          className="video-trigger"
          onClick={() => setModalVideo(slides[current].video)}
        />
      </section>

      {/* VIDEO MODAL */}
      <AnimatePresence>
        {modalVideo && (
          <motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalVideo(null)}
          >
            <ReactPlayer url={modalVideo} playing controls />
          </motion.div>
        )}
      </AnimatePresence>

      {/* INFO */}
      <section className="info">
        <div className="info-box left">
          <div className="lang">
            <span
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
            >
              English
            </span>{" "}
            /{" "}
            <span
              className={lang === "jp" ? "active" : ""}
              onClick={() => setLang("jp")}
            >
              日本語
            </span>
          </div>

          <a href="#news" className="latest">
            Latest News ↓
          </a>
        </div>

        <div className="info-box right">
          <a href="/news">
            Ramsen to Open a Base in Japan to Engage in Media Production with
            Creators
          </a>
        </div>
      </section>
    </div>
  );
}
