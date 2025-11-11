import { useRef } from 'react';
import './HomePage.css';
import tesla from './dmitry-novikov-49gi04Retc4-unsplash.jpg';
import porche from './thom-bradley-I-_PUbo6JAQ-unsplash.jpg';
import mercedes from './mr-dibo-d_KskV8-ESk-unsplash.jpg';
import golf from './martin-katler-7xryii7XrS8-unsplash.jpg';
import bmw from './jakob-rosen-KFlNr7MehPg-unsplash.jpg';
import audi from './mia-khrushch-dxVYjo9Ophk-unsplash.jpg'
import { Link } from 'react-router-dom';

const HomePage = () => {

    return (
        <div className='Home container'>
            <h3 className='text-center'>Bienvenue dans notre Home Page</h3>
            <h5 className='text-center'>Voici quelque exemple de nos voiture , juste pour avoir une petite idée</h5>
            <div className='row mt-5'>
                <div className='col-lg-4 col-md-6 col-sm-12 mt-3'>
                    <div className='card cd1'>
                        <img src={tesla} className='card-img-top' alt="voiture" />
                        <div className='card-body'>
                            <h5 className="card-title">Tesla Model S</h5>
                            <p className="card-text">Voiture électrique haut de gamme avec autonomie prolongée</p>
                            <Link href="#" className="btn btn-primary">Go somewhere</Link>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4 col-md-6 col-sm-12 mt-3'>
                    <div className='card cd1'>
                        <img src={mercedes} className='card-img-top' alt="voiture" />
                        <div className='card-body'>
                            <h5 className="card-title">Mercedes Classe C</h5>
                            <p className="card-text">Luxueuse et confortable avec intérieur raffiné</p>
                            <Link href="#" className="btn btn-primary">Go somewhere</Link>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4 col-md-6 col-sm-12 mt-3'>
                    <div className='card cd1'>
                        <img src={bmw} className='card-img-top' alt="voiture" />
                        <div className='card-body'>
                            <h5 className="card-title">BMW Série 3</h5>
                            <p className="card-text">Berline compacte alliant sportivité et élégance</p>
                            <Link href="#" className="btn btn-primary">Go somewhere</Link>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4 col-md-6 col-sm-12 mt-3'>
                    <div className='card cd1'>
                        <img src={audi} className='card-img-top' alt="voiture" />
                        <div className='card-body'>
                            <h5 className="card-title">Audi A4</h5>
                            <p className="card-text">Berline premium avec technologie Quattro</p>
                            <Link href="#" className="btn btn-primary">Go somewhere</Link>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4 col-md-6 col-sm-12 mt-3'>
                    <div className='card cd1'>
                        <img src={golf} className='card-img-top' alt="voiture" />
                        <div className='card-body'>
                            <h5 className="card-title">Volkswagen Golf</h5>
                            <p className="card-text">Compacte polyvalente et fiable</p>
                            <Link href="#" className="btn btn-primary">Go somewhere</Link>
                        </div>
                    </div>
                </div>
                
                <div className='col-lg-4 col-md-6 col-sm-12 mt-3'>
                    <div className='card cd1'>
                        <img src={porche} className='card-img-top' alt="voiture" />
                        <div className='card-body'>
                            <h5 className="card-title">Porsche 911</h5>
                            <p className="card-text">Icône sportive allemande au design intemporel</p>
                            <Link href="#" className="btn btn-primary">Go somewhere</Link>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    )
}

export default HomePage;