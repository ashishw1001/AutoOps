import { useState } from 'react'
import './Login.css'

const generateCaptcha = () =>
  Math.random().toString(36).substring(2, 7).toUpperCase()

function Login() {
  const [captcha, setCaptcha] = useState(generateCaptcha())
  const refreshCaptcha = () => setCaptcha(generateCaptcha())

  return (
    <div className="login-container">
      <div className="overlay">

        <div className="left-panel">
          <div className="login-card">

            <h1  className="title">Login</h1>
            <p className="subtitle">
              Intelligent IT Operations Platform
            </p>

            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter username"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
              />
            </div>

            <div className="form-group">
              <label>Captcha</label>

              <div className="captcha-row">
                <div className="captcha-box">{captcha}</div>

                <input
                  type="text"
                  placeholder="Enter captcha"
                />

                <button
                  type="button"
                  className="captcha-refresh"
                  onClick={refreshCaptcha}
                >
                  Refresh
                </button>
              </div>
            </div>

            <button className="login-btn">
              Login
            </button>

            <div className="links">
              <a href="/">Forgot Password?</a>
              <a href="/">SSO User? Sign In</a>
            </div>

          </div>
        </div>

        <div className="right-panel">
          <div className="branding">

            <div className="logo-circle">
              <img
                className="logo-image"
                src="https://i.ibb.co/9m5BPCkZ/IMG-20260605-001827.png"
                alt="AutoOps logo"
              />
            </div>

            <h1>
              <span className="logo-blue">Auto</span>
              <span className="logo-white">Ops</span>
            </h1>

            <p>
              Automate · Monitor · Operate
            </p>
            <p className="platform-tagline">
              Intelligent IT Operations Platform
            </p>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Login