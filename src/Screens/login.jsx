import React, { useState } from 'react';
import Input from '../Components/Input';
import Password from '../Components/Password';
import './login.css';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Firebase/Firebase';
import Swal from 'sweetalert2';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../Firebase/Firebase';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Swal.fire({
        icon: 'error',
        title: 'Failed',
        text: 'Please enter both email and password',
      });
      return;
    }

    try {
      // Secure login using Firebase Auth
      const usercreditional=await signInWithEmailAndPassword(auth, email, password);
      const uid = usercreditional.user.uid;
      const docref = doc(db,"Users",uid)
      const userdata = await getDoc(docref);
      console.log(userdata)
      if(userdata.exists()){
          const users = userdata.data();
          localStorage.setItem('name',users.name)
          localStorage.setItem('email',users.email)
          localStorage.setItem('uid',uid)
          
      }
      
      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        showConfirmButton: false,
        timer: 1500,
      });

      navigate('/dashboard'); // Fix typo: from './dashoard'
    } catch (error) {
      console.error('Login Error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.message || 'Invalid email or password',
      });
    }
  };

  return (
    <div className="login-wrapper">
      <div className="overlay"></div>

      <div className="login-box">
        <h2 className="login-title">Login</h2>

        <Input Tag="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Password value={password} onChange={(e) => setPassword(e.target.value)} />

        <button className="login-button" onClick={handleLogin}>
          Login
        </button>

        <button className="toggle-button" onClick={() => navigate('/signup')}>
          Don't have an account? Sign Up
        </button>
      </div>
    </div>
  );
}

export default Login;
