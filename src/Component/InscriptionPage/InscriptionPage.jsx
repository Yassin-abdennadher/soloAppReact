import { useState } from 'react';
import './InscriptionPage.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const InscriptionPage = () => {
    const [InscEmail, setInscEmail] = useState('');
    const [InscPwd, setInscPwd] = useState('');
    const [Prenom, setPrenom] = useState('');
    const [Nom, setNom] = useState('');
    const [age, setAge] = useState('');
    const [phone, setPhone] = useState('');
    const [location, setLocation] = useState('');
    const [profession, setProfession] = useState('');
    const [bio, setBio] = useState('');
    const [newId,setNewId] = useState(10);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setNewId(prev => prev + 10);
        console.log(newId)
        axios.post('http://localhost:3010/users', {
            "id":newId,
            "firstName": Prenom,
            "lastName": Nom,
            "age": age,
            "phone": phone,
            "email": InscEmail,
            "password": InscPwd,
            "location": location,
            "profession": profession,
            "bio": bio,
        }
        )
        navigate("/Login");
    }
    return (
        <div className='Inscription'>
            <div className='container'>
                <div className='d-flex justify-content-center align-items-center'>
                    <div className='card cd'>
                        <div className="mb-3">
                            <h2 className='text-center'>Bienvenue</h2>
                            <h4 className='text-center'>Connectez-vous pour acceder a votre espace</h4>
                        </div>
                        <div className="card-body">
                            <form>
                                <div className="row mb-3">
                                    <div className='col-6'>
                                        <label htmlFor="nom" className="form-label">nom</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="nom"
                                            onChange={(e) => setNom(e.target.value)}
                                            value={Nom}
                                            required
                                        />
                                    </div>
                                    <div className='col-6'>
                                        <label htmlFor="prenom" className="form-label">prénom</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="prenom"
                                            onChange={(e) => setPrenom(e.target.value)}
                                            value={Prenom}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className='col-6'>
                                        <label htmlFor="age" className="form-label">age</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="age"
                                            onChange={(e) => setAge(e.target.value)}
                                            value={age}
                                            required
                                        />
                                    </div>
                                    <div className='col-6'>
                                        <label htmlFor="tel" className="form-label">Tel</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="tel"
                                            onChange={(e) => setPhone(e.target.value)}
                                            value={phone}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className='col-6'>
                                        <label htmlFor="location" className="form-label">location</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="location"
                                            onChange={(e) => setLocation(e.target.value)}
                                            value={location}
                                            required
                                        />
                                    </div>
                                    <div className='col-6'>
                                        <label htmlFor="profession" className="form-label">profession</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="profession"
                                            onChange={(e) => setProfession(e.target.value)}
                                            value={profession}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="exampleInputEmail1"
                                        aria-describedby="emailHelp"
                                        onChange={(e) => setInscEmail(e.target.value)}
                                        value={InscEmail}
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
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="exampleInputPassword1"
                                        onChange={(e) => setInscPwd(e.target.value)}
                                        value={InscPwd}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="confirmInputPassword1" className="form-label">Confirm Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="confirmInputPassword1"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="bio" className="form-label">Bio</label>
                                    <textarea
                                        className="form-control"
                                        id="bio"
                                        
                                        onChange={(e) => setBio(e.target.value)}
                                        value={bio}
                                        required
                                    />
                                </div>
                                <div className='row mt-5'>
                                    <button
                                        type="button col-6"
                                        className="btn btn-outline-primary"
                                        onClick={handleSubmit}
                                    >
                                        S'inscrire
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InscriptionPage;