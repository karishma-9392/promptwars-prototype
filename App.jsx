
import { useState } from "react";
import Auth from "./Auth";

function App() {
  const [search, setSearch] = useState("");
  const [connected, setConnected] = useState([]);
  const [showMatches, setShowMatches] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const people = [
    {
      name: "Alex Morgan",
      role: "AI Developer",
      skills: "Python, Machine Learning",
      country: "USA"
    },
    {
      name: "Priya Sharma",
      role: "Frontend Developer",
      skills: "React, JavaScript",
      country: "India"
    },
    {
      name: "Daniel Lee",
      role: "Data Scientist",
      skills: "Python, Data Science",
      country: "Singapore"
    },
    {
      name: "Sarah Wilson",
      role: "Web Developer",
      skills: "HTML, CSS, JavaScript",
      country: "UK"
    }
  ];

  const filtered = people.filter((p) =>
    `${p.name} ${p.role} ${p.skills} ${p.country}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const mySkills = ["Python", "Machine Learning", "AI"];

  const matches = people
    .map((p) => {
      const skills = p.skills
        .split(",")
        .map((skill) => skill.trim().toLowerCase());

      const matchedSkills = skills.filter((skill) =>
        mySkills.some((mine) => mine.toLowerCase() === skill)
      );

      return {
        ...p,
        matchedSkills,
        score: Math.round(
          (matchedSkills.length / mySkills.length) * 100
        )
      };
    })
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score);

  const handleConnect = (name) => {
    setConnected((previous) =>
      previous.includes(name) ? previous : [...previous, name]
    );
  };

  if (showAuth) {
    return <Auth onBack={() => setShowAuth(false)} />;
  }

  return (
    <div>
      <style>{`
        * { box-sizing: border-box; }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f3f6fc;
        }

        nav {
          background: #101c38;
          color: white;
          padding: 20px 8%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        nav h2 { color: #55d6ff; margin: 0; }

        nav span { cursor: pointer; }

        .loginButton {
          background: #55d6ff;
          color: #101c38;
          font-weight: bold;
          margin: 0;
        }

        .hero {
          text-align: center;
          padding: 65px 20px;
          background: linear-gradient(120deg,#101c38,#174c82);
          color: white;
        }

        .hero h1 { font-size: 40px; }

        .hero p { font-size: 17px; }

        input {
          width: 80%;
          max-width: 500px;
          padding: 15px;
          border: 0;
          border-radius: 8px;
          margin-top: 20px;
          color: #111827;
          background: white;
          caret-color: #111827;
          font-size: 16px;
        }

        input::placeholder { color: #666; }

        main {
          padding: 35px 8%;
          text-align: center;
        }

        .profiles {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 22px;
        }

        .profile {
          background: white;
          padding: 25px;
          width: 270px;
          border-radius: 12px;
          box-shadow: 0 4px 15px #0001;
        }

        .avatar { font-size: 45px; }

        button {
          background: #1769aa;
          color: white;
          border: 0;
          padding: 11px 22px;
          border-radius: 7px;
          cursor: pointer;
          margin-top: 10px;
        }

        button:hover { background: #0d4f85; }

        button:disabled {
          background: #16865a;
          cursor: default;
        }

        .ai {
          margin: 40px auto;
          padding: 30px;
          background: #e1efff;
          border-radius: 12px;
        }

        .match {
          background: white;
          padding: 20px;
          margin: 15px auto;
          max-width: 450px;
          border-radius: 12px;
          box-shadow: 0 4px 15px #0001;
        }

        .score {
          color: #16865a;
          font-size: 22px;
          font-weight: bold;
        }

        footer {
          background: #101c38;
          color: white;
          padding: 20px;
          text-align: center;
        }

        @media (max-width: 600px) {
          .hero h1 { font-size: 29px; }
          input { width: 95%; }
        }
      `}</style>

      <nav>
        <h2>🌐 WORLDLINK AI</h2>

        <div>
          <span>Home | Explore | About</span>
          <button
            className="loginButton"
            onClick={() => setShowAuth(true)}
          >
            Login / Register
          </button>
        </div>
      </nav>

      <section className="hero">
        <h1>
          Connect Globally.
          <br />
          Collaborate Beyond Borders.
        </h1>

        <p>
          Discover people, share skills and build projects around the world.
        </p>

        <input
          type="text"
          placeholder="Search people, skills or countries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <main>
        <h2>Discover Global Talent 🌍</h2>

        <div className="profiles">
          {filtered.map((p) => (
            <div className="profile" key={p.name}>
              <div className="avatar">👤</div>
              <h3>{p.name}</h3>
              <p>{p.role}</p>
              <p>💡 {p.skills}</p>
              <p>🌍 {p.country}</p>

              <button
                disabled={connected.includes(p.name)}
                onClick={() => handleConnect(p.name)}
              >
                {connected.includes(p.name)
                  ? "Connected ✓"
                  : "Connect"}
              </button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p>No profiles found. Try another search.</p>
        )}

        <section className="ai">
          <h2>✨ AI Smart Matching</h2>

          <p>
            Discover collaborators based on your skills and interests.
          </p>

          <button onClick={() => setShowMatches(!showMatches)}>
            {showMatches ? "Hide AI Matches" : "Explore AI Matching"}
          </button>

          {showMatches && (
            <div>
              <h3>Recommended Collaborators 🌍</h3>

              {matches.map((p) => (
                <div className="match" key={p.name}>
                  <div className="avatar">👤</div>
                  <h3>{p.name}</h3>
                  <p>{p.role}</p>
                  <p>🌍 {p.country}</p>
                  <p>Matching Skills: {p.matchedSkills.join(", ")}</p>
                  <p className="score">{p.score}% Match</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        © 2026 WORLDLINK AI | Connect. Collaborate. Create.
      </footer>
    </div>
  );
}

export default App;
