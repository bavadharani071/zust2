import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from './store';

function Login() {
  const [name, setName] = useState('');
  const setUsername = useUserStore((state) => state.setUsername);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (name.trim() !== '') {
      setUsername(name);
      navigate('/dashboard');
    } else {
      alert('Please enter a username');
    }
  };

  return (
    <div className='div'>
      <h1 className='log'>Login Page</h1>
      <input className='input'
        type="text"
        placeholder="Enter your username"
        value={name}
        onChange={(e) => setName(e.target.value)}
        
      />
      <button className='btn'
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
