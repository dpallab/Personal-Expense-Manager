// import React, { useState } from 'react'
// import axios from 'axios'
// import { useNavigate } from 'react-router-dom'

// const Register = () => {
//   const navigate = useNavigate();

//   const [data, setData] = useState({
//     name: "",
//     email: "",
//     password: ""
//   })

//   const [image, setImage] = useState(null)

//   const handleImage = (event) => {
//     setImage(event.target.files[0]);

//     //console e image as6e ki check korar jonno
//     const tempImage = event.target.files[0]
//     console.log(tempImage);
//   }

//   const handleChange = (event) => {
//     setData({ ...data, [event.target.name]: event.target.value })
//   }

//   const handleSubmit = (event) => {
//     event.preventDefault()
//     const formData = {
//       "name": data.name,
//       "email": data.email,
//       "password": data.password,
//       "image": image
//     }
//     axios.post('http://localhost:3000/api/register', formData,
//       {
//         headers: {
//           "Content-Type": "multipart/form-data"
//         }
//       }).then((res) => {
//         alert("Registration Completed")
//         navigate('/login')
//         console.log(res);
//       }).catch((error) => {
//         // alert("Registration Failed")
//         alert(error.response.data.message);
//         console.log("Registration error is:-", error)
//       })
//   }

//   const goToLogin = () => {
//     navigate("/login")
//   }

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" name='name' onChange={handleChange} placeholder='Enter Name' required />
//         <br />

//         <input type="email" name='email' onChange={handleChange} placeholder='Enter Email' required />
//         <br />
//         <input type="password" name='password' onChange={handleChange} placeholder='Enter password' required />
//         <br />
//         <label htmlFor="">Enter Profile pic</label>
//         <br />
//         <input type="file" name='image' onChange={handleImage} accept=".jpg,.png,.jpeg" required />
//         <br />
//         <button>Submit</button>
//       </form>
//       <button onClick={goToLogin}>Login Page</button>
//     </div>
//   )
// }

// export default Register


// export default Register
import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './CSS/Register.css'

const Register = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const [image, setImage] = useState(null)

  const handleImage = (event) => {
    setImage(event.target.files[0]);

    const tempImage = event.target.files[0]
    console.log(tempImage);
  }

  const handleChange = (event) => {
    setData({ ...data, [event.target.name]: event.target.value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = {
      "name": data.name,
      "email": data.email,
      "password": data.password,
      "image": image
    }

    axios.post(
      'http://localhost:3000/api/register',
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    ).then((res) => {
      alert("Registration Completed")
      navigate('/login')
      console.log(res);
    }).catch((error) => {
      alert(error.response.data.message);
      console.log("Registration error is:-", error)
    })
  }

  const goToLogin = () => {
    navigate("/login")
  }

  return (
    <div className="register-container">
      <form className="register-box" onSubmit={handleSubmit}>

        <h2>Join Us Today 🚀</h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
          required
        />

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

        <label className="file-label">Profile Picture</label>
        <input
          type="file"
          name="image"
          onChange={handleImage}
          accept=".jpg,.png,.jpeg"
          required
        />

        <button type="submit">Register</button>

        <p className="login-link">
          Already have an account?
          <span onClick={goToLogin}> Login</span>
        </p>

      </form>
    </div>
  )
}

export default Register
