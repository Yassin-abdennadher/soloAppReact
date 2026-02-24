import { useState } from 'react';
import './HomePage.css';
import tesla from './dmitry-novikov-49gi04Retc4-unsplash.jpg';
import porche from './thom-bradley-I-_PUbo6JAQ-unsplash.jpg';
import mercedes from './mr-dibo-d_KskV8-ESk-unsplash.jpg';
import golf from './martin-katler-7xryii7XrS8-unsplash.jpg';
import bmw from './jakob-rosen-KFlNr7MehPg-unsplash.jpg';
import audi from './mia-khrushch-dxVYjo9Ophk-unsplash.jpg';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const [formData, setFormData] = useState({
        nom: '',
        email: '',
        message: ''
    });

    const featuredCars = [
        {
            id: 1,
            image: tesla,
            title: "Tesla Model S",
            description: "Révolutionnez votre conduite avec la Model S. Autonomie exceptionnelle de 650km, accélération 0-100 km/h en 2.1 secondes et conduite entièrement autonome.",
            price: "À partir de 94 990€",
            features: ["Autonomie 650km", "0-100 km/h: 2.1s", "Conduite autonome", "Recharge rapide"],
            link: "/vehicules/tesla-model-s"
        },
        {
            id: 2,
            image: mercedes,
            title: "Mercedes Classe C",
            description: "L'excellence allemande réinventée. Confort ultime, technologie MBUX avancée et design épuré pour une expérience de conduite incomparable.",
            price: "À partir de 49 900€",
            features: ["Système MBUX", "Conduite semi-autonome", "Intérieur cuir", "Assistance parking"],
            link: "/vehicules/mercedes-classe-c"
        },
        {
            id: 3,
            image: bmw,
            title: "BMW Série 3",
            description: "La sportivité authentique alliée au luxe moderne. Dynamique de conduite exceptionnelle et technologies innovantes pour les passionnés.",
            price: "À partir de 45 900€",
            features: ["xDrive intelligent", "Digital Cockpit", "Conduite sport+", "BMW Intelligent"],
            link: "/vehicules/bmw-serie-3"
        },
        {
            id: 4,
            image: audi,
            title: "Audi A4",
            description: "Le mariage parfait entre performance et élégance. Transmission Quattro légendaire et finition premium exceptionnelle.",
            price: "À partir de 42 500€",
            features: ["Quattro permanent", "Virtual Cockpit", "Assistance conducteur", "LED Matrix"],
            link: "/vehicules/audi-a4"
        },
        {
            id: 5,
            image: golf,
            title: "Volkswagen Golf",
            description: "L'icône intemporelle réinventée. Polyvalence, fiabilité et technologies connectées pour le quotidien.",
            price: "À partir de 29 990€",
            features: ["Digital Cockpit", "Assistance Travel", "Connectivité Car-Net", "Eco-moteur"],
            link: "/vehicules/vw-golf"
        },
        {
            id: 6,
            image: porche,
            title: "Porsche 911",
            description: "L'icône sportive absolue. Performance brute, design intemporel et héritage racing au service de votre passion.",
            price: "À partir de 112 000€",
            features: ["0-100 km/h: 3.7s", "Châssis sport", "PDK optimisé", "Sport Chrono"],
            link: "/vehicules/porsche-911"
        }
    ];

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logique d'envoi du formulaire
        console.log('Formulaire soumis:', formData);
        alert('Merci pour votre message ! Nous vous recontacterons rapidement.');
        setFormData({ nom: '', email: '', message: '' });
    };

    return (
        <div className='homepage'>
            {/* Hero Section */}
            <section className='hero-section'>
                <div className='hero-overlay'>
                    <div className='hero-content'>
                        <h1 className='hero-title'>L'Excellence Automobile à Votre Portée</h1>
                        <p className='hero-subtitle'>
                            Découvrez notre collection exclusive de véhicules premium et trouvez la voiture de vos rêves
                        </p>
                        <div className='hero-buttons'>
                            <Link to="/vehicules" className='btn btn-primary btn-lg'>
                                Découvrir la Collection
                            </Link>
                            <Link to="/contact" className='btn btn-outline-light btn-lg'>
                                Prendre Rendez-vous
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Cars Section */}
            <section className='featured-section'>
                <div className='container'>
                    <div className='section-header'>
                        <h2>Véhicules d'Exception</h2>
                        <p>Notre sélection de voitures premium soigneusement choisies pour leur excellence</p>
                    </div>
                    
                    <div className='row'>
                        {featuredCars.map(car => (
                            <div key={car.id} className='col-lg-4 col-md-6 col-sm-12 mb-4'>
                                <div className='car-card'>
                                    <div className='car-image-container'>
                                        <img src={car.image} className='car-image' alt={car.title} />
                                        <div className='car-overlay'>
                                            <span className='car-price'>{car.price}</span>
                                        </div>
                                    </div>
                                    <div className='car-content'>
                                        <h5 className='car-title'>{car.title}</h5>
                                        <p className='car-description'>{car.description}</p>
                                        
                                        <div className='car-features'>
                                            {car.features.map((feature, index) => (
                                                <span key={index} className='feature-tag'>{feature}</span>
                                            ))}
                                        </div>
                                        
                                        <div className='car-actions'>
                                            <Link to={car.link} className='btn btn-primary'>
                                                Voir les Détails
                                            </Link>
                                            <button className='btn btn-outline-secondary'>
                                                Essai Routier
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className='services-section'>
                <div className='container'>
                    <div className='section-header'>
                        <h2>Nos Services Premium</h2>
                        <p>Une expérience client exceptionnelle de l'achat à l'entretien</p>
                    </div>
                    <div className='row'>
                        <div className='col-md-4 service-item'>
                            <div className='service-icon'>
                                <i className='fas fa-car'></i>
                            </div>
                            <h4>Essai Routier Personnalisé</h4>
                            <p>Testez votre futur véhicule dans les conditions qui vous ressemblent</p>
                        </div>
                        <div className='col-md-4 service-item'>
                            <div className='service-icon'>
                                <i className='fas fa-shield-alt'></i>
                            </div>
                            <h4>Garantie Étendue</h4>
                            <p>Protection complète jusqu'à 5 ans sur l'ensemble de votre véhicule</p>
                        </div>
                        <div className='col-md-4 service-item'>
                            <div className='service-icon'>
                                <i className='fas fa-tools'></i>
                            </div>
                            <h4>Entretien Sur Mesure</h4>
                            <p>Service après-vente premium avec prise en charge personnalisée</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className='contact-section'>
                <div className='container'>
                    <div className='contact-card'>
                        <div className='row'>
                            <div className='col-lg-8 mx-auto'>
                                <div className='contact-header'>
                                    <h2>Votre Projet Automobile Nous Intéresse</h2>
                                    <p>Parlez-nous de vos attentes, notre conseiller vous accompagne dans votre recherche</p>
                                </div>
                                
                                <form onSubmit={handleSubmit} className='contact-form'>
                                    <div className='row'>
                                        <div className='mb-3 col-lg-6'>
                                            <label htmlFor="nom" className="form-label">Nom Complet *</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                id="nom" 
                                                placeholder="Votre nom et prénom"
                                                value={formData.nom}
                                                onChange={handleInputChange}
                                                required 
                                            />
                                        </div>
                                        <div className='mb-3 col-lg-6'>
                                            <label htmlFor="email" className="form-label">Email *</label>
                                            <input 
                                                type="email" 
                                                className="form-control" 
                                                id="email" 
                                                placeholder="votre@email.com"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required 
                                            />
                                        </div>
                                    </div>
                                    <div className='mb-4'>
                                        <label htmlFor="message" className="form-label">Votre Message</label>
                                        <textarea 
                                            className="form-control" 
                                            id="message" 
                                            rows="4"
                                            placeholder="Parlez-nous de votre recherche : type de véhicule, budget, utilisations..."
                                            value={formData.message}
                                            onChange={handleInputChange}
                                        ></textarea>
                                    </div>
                                    <div className='text-center'>
                                        <button type="submit" className="btn btn-primary btn-lg">
                                            Être Contacté par un Expert
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HomePage;