import { useContext, useState } from "react";
import axios from "axios";
import './login.css';
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { setAdminToken } from '../../../slices/adminSlice'
import { AdminContext } from "../../../Context/adminContext";
import { useNavigate } from "react-router-dom";

const LoginContainer = () => {
    const [input, setInput] = useState({
        email: '',
        password: ''
    });
    const [isLogin, setIsLogin] = useState(false);
    const [error, setError] = useState('');
    const adminContext = useContext(AdminContext);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleInput = (event) => {
        const { name, value } = event.target;
        if (name) {
            setInput((prevState) => ({
                ...prevState,
                [name]: value
            }));
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsLogin(true);
        setError('');

        try {
            const { data } = await axios.post('http://localhost:3000/admin/login', {
                email: input.email,
                password: input.password
            }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (data.accessToken && data.refreshToken) {
                setInput({ email: '', password: '' });
                Cookies.set('adminAccessToken', data.accessToken);
                Cookies.set('adminRefreshToken', data.refreshToken);
                dispatch(setAdminToken(data.accessToken));
                adminContext?.setIsAuth(true);
                navigate('/admin/dashboard');
            } else {
                setError(data.message);
            }
        } catch (err) {
            console.error("Login error:", err);
            setError("Failed to login. Please try again.");
        } finally {
            setIsLogin(false);
        }
    };

    return (
        <div className="login-container">
            <h2>Login</h2>
            <p style={{ color: 'red' }}>{error}</p>
            <form onSubmit={handleSubmit}>
                <input type="email" name="email" value={input.email} onChange={handleInput} placeholder="Enter Email" />
                <input type="password" name="password" value={input.password} onChange={handleInput} placeholder="Enter Password" />
                <button type="submit" disabled={isLogin}>
                    {isLogin ? "Logging in..." : "Submit"}
                </button>
            </form>
        </div>
    );
};

export default LoginContainer;
