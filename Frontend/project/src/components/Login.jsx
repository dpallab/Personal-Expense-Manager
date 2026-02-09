import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './CSS/Login.css'

const Login = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (event) => {
    setData({ ...data, [event.target.name]: event.target.value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = {
      "email": data.email,
      "password": data.password,
    }

    axios.post('http://localhost:3000/api/login', formData)
      .then((res) => {
        if (res.status == 200) {
          Cookies.set("token", res.data.token)
          alert(res.data.message)
          navigate('/dashboard')
          console.log(res);
        }
      }).catch((error) => {
        alert(error.response.data.message);
        console.log("Login error is:-", error)
      })
  }

  const goToRegister = () => {
    navigate("/register")
  }

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>

        <h2>Let’s Get You Logged In</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>

        <p className="signup-link">
          Don’t have an account?
          <span onClick={goToRegister}> Sign up</span>
        </p>

      </form>
    </div>
  )
}

export default Login
