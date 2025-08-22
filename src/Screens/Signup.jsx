import React, { useState } from 'react';
import Input from '../Components/Input';
import Password from '../Components/Password';
import './login.css';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { db, auth } from '../Firebase/Firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Failed',
        text: 'Fill All Fields!',
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Failed',
        text: 'Passwords do not match!',
      });
      return;
    }

    try {
      // ✅ Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // ✅ Save additional data in Firestore (optional)
      await setDoc(doc(db, 'Users', user.uid), {
        name: name,
        email: email,
        uid: user.uid,
        createdAt: new Date(),
      });

      Swal.fire({
        icon: 'success',
        title: 'Signup Successful!',
        showConfirmButton: false,
        timer: 1500,
      });

      navigate('/');
    } catch (error) {
      console.error('Signup Error:', error.message);
      Swal.fire({
        icon: 'error',
        title: 'Signup Error',
        text: error.message,
      });
    }
  };

  return (
    <div className="login-wrapper">
      <div className="overlay"></div>

      <div className="login-box">
        <h2 className="login-title">Create Account</h2>

        <Input Tag="First Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input Tag="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Password label="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Password label="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />

        <button className="login-button" onClick={handleSignup}>
          Sign Up
        </button>

        <button className="toggle-button" onClick={() => navigate('/')}>
          Already have an account? Login
        </button>
      </div>
    </div>
  );
}

export default Signup;
