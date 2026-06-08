import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState("");
  const [sessionData, setSessionData] = useState("");
  const [cookieData, setCookieData] = useState("");

  const COOKIE_KEY = "testCookie";
  const SESSION_KEY = "testSession";

  useEffect(() => {
    setSessionData(sessionStorage.getItem(SESSION_KEY) || "No session data");
    setCookieData(document.cookie || "No cookies found");
  }, []);

  // SESSION
  const saveSession = () => {
    sessionStorage.setItem(SESSION_KEY, input);
    setSessionData(input);
  };

  const clearSession = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setSessionData("Cleared");
  };

  // COOKIE
  const setCookie = () => {
    document.cookie = `${COOKIE_KEY}=${input}; max-age=3600; path=/`;
    setCookieData(document.cookie);
  };

  const readCookie = () => {
    setCookieData(document.cookie || "No cookies found");
  };

  const clearCookie = () => {
    document.cookie = `${COOKIE_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    setCookieData("Cookie cleared");
  };

  return (
    <div className="page">

      {/* HEADER */}
      <header className="header">
        <div className="logoRow">
          <img src={viteLogo} className="logo" />
          <img src={reactLogo} className="logo" />
        </div>

        <h1>Cache & Session Testing Dashboard</h1>
        <p>Vite + React Debug Tool for Deployment Testing</p>

        <div className="heroBox">
          <img src={heroImg} className="heroImg" />
        </div>

        <button className="counterBtn" onClick={() => setCount((c) => c + 1)}>
          Click Counter: {count}
        </button>
      </header>

      {/* INPUT SECTION */}
      <section className="grid">

        {/* INPUT CARD */}
        <div className="card">
          <h2>🧪 Test Input</h2>

          <input
            className="input"
            placeholder="Enter value..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        {/* SESSION CARD */}
        <div className="card">
          <h2>📂 Session Storage</h2>

          <div className="btnRow">
            <button onClick={saveSession}>Save</button>
            <button onClick={clearSession} className="danger">Clear</button>
          </div>

          <div className="output">
            {sessionData}
          </div>
        </div>

        {/* COOKIE CARD */}
        <div className="card">
          <h2>🍪 Cookie Storage</h2>

          <div className="btnRow">
            <button onClick={setCookie}>Set</button>
            <button onClick={readCookie}>Read</button>
            <button onClick={clearCookie} className="danger">Clear</button>
          </div>

          <div className="output">
            {cookieData}
          </div>
        </div>

      </section>
    </div>
  );
}

export default App;