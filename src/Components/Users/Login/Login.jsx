import React, { useContext, useState } from "react";
import './Login.css';
import { useDispatch } from "react-redux";
import { UserContext } from "../../../Context/userContext";
import Cookies from "js-cookie";
import { setUserToken } from '../../../slices/userSlice';
import { useNavigate } from "react-router-dom";
import axios from "axios";

const LoginContainer = () => {
    const dispatch = useDispatch();
    const userContext = useContext(UserContext);
    const [login, setLogin] = useState(true);
    const [input, setInput] = useState({
        name: '',
        email: '',
        password: ''
    });
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Handle input changes
    const handleInput = (event) => {
        const { name, value } = event.target;
        setInput((prevState) => ({
            ...prevState,
            [name]: value
        }));
    };

    // Validate fields with trimming
    const validateFields = () => {
        const nameTrimmed = input.name.trim();
        const emailTrimmed = input.email.trim();
        const passwordTrimmed = input.password.trim();

        // Check for empty fields after trimming
        if (!emailTrimmed || !passwordTrimmed || (!login && !nameTrimmed)) {
            return 'All fields are required.';
        }

        // Email format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailTrimmed)) {
            return 'Please enter a valid email address.';
        }

        // Password length check
        if (passwordTrimmed.length < 6) {
            return 'Password must be at least 6 characters long.';
        }

        return ''; // No errors
    };

    // Handle form submission
    const handleSubmit = async (event) => {
        event.preventDefault();

        // Validate inputs
        const validationError = validateFields();
        if (validationError) {
            setError(validationError);
            return;
        }

        setError('');

        // Use trimmed values for API call
        const obj = login
            ? {
                email: input.email.trim(),
                password: input.password.trim()
              }
            : {
                name: input.name.trim(),
                email: input.email.trim(),
                password: input.password.trim()
              };

        const url = login
            ? 'http://localhost:3000/login'
            : 'http://localhost:3000/register';

        try {
            const response = await axios.post(url, obj, {
                headers: { 'Content-Type': 'application/json' }
            });
            const data = response.data;

            if (login) {
                // Login flow
                if (data.accessToken && data.refreshToken) {
                    setInput({ name: '', email: '', password: '' });
                    Cookies.set('accessToken', data.accessToken);
                    Cookies.set('refreshToken', data.refreshToken);
                    dispatch(setUserToken(data.accessToken));
                    userContext?.setIsAuth(true);
                    navigate('/home');
                } else {
                    setError(data.message || 'Invalid credentials.');
                }
            } else {
                // Registration flow
                setMessage(data.message || 'Registration successful.');
                setLogin(true);
                setInput({ name: '', email: '', password: '' });
                navigate('/login');
            }
        } catch (err) {
            console.error(err);
            setError('Something went wrong. Please try again.');
        }
    };

    return (
        <div className="login-container">
            <h2>{login ? 'Login' : 'Register'}</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {message && <p style={{ color: 'green' }}>{message}</p>}

            <form onSubmit={handleSubmit}>
                {!login && (
                    <input
                        type="text"
                        name="name"
                        value={input.name}
                        onChange={handleInput}
                        placeholder="Enter name"
                    />
                )}
                <input
                    type="email"
                    name="email"
                    value={input.email}
                    onChange={handleInput}
                    placeholder="Enter email"
                />
                <input
                    type="password"
                    name="password"
                    value={input.password}
                    onChange={handleInput}
                    placeholder="Enter password"
                />

                <button type="submit">
                    {login ? 'Login' : 'Register'}
                </button>

                <span
                    onClick={() => {
                        setLogin(!login);
                        setError('');
                        setMessage('');
                        setInput({ name: '', email: '', password: '' });
                    }}
                    style={{ cursor: 'pointer', color: 'blue' }}
                >
                    {login
                        ? "Don't have an account? Sign Up"
                        : "Already have an account? Log In"}
                </span>
            </form>
        </div>
    );
};

export default LoginContainer;











































// import React, { useContext, useState } from "react";
// import './Login.css';
// import { useDispatch } from "react-redux";
// import { UserContext } from "../../../Context/userContext";
// import Cookies from "js-cookie";
// import { setUserToken } from '../../../slices/userSlice'
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const LoginContainer = () => {
//     const dispatch = useDispatch();
//     const userContext = useContext(UserContext);
//     const [login, setLogin] = useState(true);
//     const [input, setInput] = useState({
//         name: '',
//         email: '',
//         password: ''
//     });
//     const navigate = useNavigate();
//     const [error, setError] = useState('');
//     const [message, setMessage] = useState('');

//     const handleInput = (event) => {
//         const { name, value } = event.target;
//         setInput((prevState) => ({
//             ...prevState,
//             [name]: value
//         }));
//     };

//     const handleSubmit = async (event) => {
//         event.preventDefault();
//         const url = login ? 'http://localhost:3000/login' : 'http://localhost:3000/register';
//         const obj = login ? { email: input.email, password: input.password } : input;

//         try {
//             const response = await axios.post(url, obj, {
//                 headers: { 'Content-Type': 'application/json' }
//             });
//             const data = response.data;

//             if (login) {
//                 if (data.accessToken && data.refreshToken) {
//                     setInput({ name: '', email: '', password: '' });
//                     Cookies.set('accessToken', data.accessToken);
//                     Cookies.set('refreshToken', data.refreshToken);
//                     dispatch(setUserToken(data.accessToken));
//                     userContext?.setIsAuth(true);
//                     navigate('/home');
//                 } else {
//                     setError(data.message);
//                 }
//             } else {
//                 setMessage(data.message);
//                 navigate('/login');
//                 setLogin(true);
//             }
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     return (
//         <div className="login-container">
//             <h2>{login ? 'Login' : 'Register'}</h2>
//             <p style={{ color: 'red' }}>{error}</p>
//             <form onSubmit={handleSubmit}>
//                 {!login && (
//                     <input type="text" name="name" value={input.name} onChange={handleInput} placeholder="Enter name" />
//                 )}
//                 <input type="email" name="email" value={input.email} onChange={handleInput} placeholder="Enter email" />
//                 <input type="password" name="password" value={input.password} onChange={handleInput} placeholder="Enter password" />
//                 <button type="submit">Submit</button>
//                 <span onClick={() => setLogin(!login)}>{login ? "Don't have an account? Sign Up" : "Already have an Account? Log In"}</span>
//             </form>
//         </div>
//     );
// };

// export default LoginContainer;
