import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { setToken } from "../auth";

export default function Login({ API, onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [eyeAngle, setEyeAngle] = useState({ left: 0, right: 0 });
  const [covering, setCovering] = useState(false);
  const faceRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleMouseMove(e) {
      if (!faceRef.current) return;
      const face = faceRef.current.getBoundingClientRect();
      const faceCenterX = face.left + face.width / 2;
      const faceCenterY = face.top + face.height / 2;

      const leftEyeX = faceCenterX - 18;
      const rightEyeX = faceCenterX + 18;
      const eyeY = faceCenterY - 10;

      const leftAngle = Math.atan2(e.clientY - eyeY, e.clientX - leftEyeX);
      const rightAngle = Math.atan2(e.clientY - eyeY, e.clientX - rightEyeX);

      setEyeAngle({ left: leftAngle, right: rightAngle });
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.post(`${API}/auth/login`, form);
      setToken(res.data.token);
      onLogin();
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  }

  function pupilPosition(angle) {
    const distance = 6;
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
    };
  }

  const leftPupil = pupilPosition(eyeAngle.left);
  const rightPupil = pupilPosition(eyeAngle.right);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="footer-coin">€</div>
          <div className="footer-text">
            <span className="money">Money</span>
            <span className="tracker">Tracker</span>
          </div>
        </div>

        {/* Animated character */}
        <div className="character" ref={faceRef}>
          <div className="character-face">
            {covering ? (
              <div className="character-hands-cover">🙈</div>
            ) : (
              <div className="character-eyes">
                <div className="eye">
                  <div
                    className="pupil"
                    style={{
                      transform: `translate(${leftPupil.x}px, ${leftPupil.y}px)`,
                    }}
                  />
                </div>
                <div className="eye">
                  <div
                    className="pupil"
                    style={{
                      transform: `translate(${rightPupil.x}px, ${rightPupil.y}px)`,
                    }}
                  />
                </div>
              </div>
            )}
            <div className="character-mouth" />
          </div>
        </div>

        <h2>Welcome back</h2>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            onFocus={() => setCovering(true)}
            onBlur={() => setCovering(false)}
            required
          />
          <button type="submit">Login</button>
        </form>
        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
