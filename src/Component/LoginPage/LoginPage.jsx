import { useContext, useEffect, useState } from 'react';
import './LoginPage.css';
import { useNavigate } from 'react-router-dom';
import { logged } from '../../Hooks/CustomHooks';
import axios from 'axios';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [usersData, setUsersData] = useState([]);
    const { isLogged, setIsLogged } = useContext(logged);
    const { currentUser, setCurrentUser } = useContext(logged);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    }

    const fetchUsers = async () => {
        try {
            const response = await axios.get("http://localhost:3010/users");
            setUsersData(response.data);
        } catch (e) {
            console.error(e);
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();
        const user = usersData.find(user => user.email === email && user.password === password);
        if (user) {
            setIsLogged(true);
            // localStorage.setItem("connected","true");
            setCurrentUser(user);
            console.log(user)
            console.log(email, password, isLogged, currentUser);
            navigate('/Home');
        } else {
            alert("email ou mot de passe incorrect");
        }
    }

    const insc = (e) => {
        e.preventDefault();
        navigate('/Inscription');
    }

    return (
        <div className='login-container'>
            <div className='container'>
                <div className='d-flex justify-content-center align-items-center'>
                    <div className='card cd'>
                        <div className="mb-3">
                            <h2 className='text-center'>Bienvenue</h2>
                            <h4 className='text-center'>Connectez-vous pour acceder a votre espace</h4>
                        </div>
                        <div className="card-body">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="exampleInputEmail1"
                                        aria-describedby="emailHelp"
                                        onChange={(e) => setEmail(e.target.value)}
                                        value={email}
                                        required
                                    />
                                    <div
                                        id="emailHelp"
                                        className="form-text"
                                    >
                                        We'll never share your email with anyone else.
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                                    <div className='input-group'>
                                        <input
                                            type={showPassword?"text":"password"}
                                            className="form-control"
                                            id="exampleInputPassword1"
                                            onChange={(e) => setPassword(e.target.value)}
                                            value={password}
                                            required
                                        />
                                        <span
                                            className='input-group-text password-toggle'
                                            onClick={toggleShowPassword}
                                        >
                                            {<i className={`fa-solid ${showPassword? "fa-eye":"fa-eye-slash"}`}></i>}
                                        </span>
                                    </div>
                                </div>
                                <div className="mb-3 form-check">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="exampleCheck1"
                                    />
                                    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                                </div>
                                <div className='row'>
                                    <button
                                        type="submit"
                                        className="btn btn-primary col-6"
                                        onClick={handleSubmit}
                                    >
                                        Se Connecter
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-outline-primary col-5 ms-3"
                                        onClick={insc}
                                    >
                                        S'inscrire
                                        <i className="ms-3 fa-solid fa-arrow-right"></i>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;