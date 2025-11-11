import React, { useContext, useState } from 'react';
import './ProfilePage.css';
import { logged } from '../../Hooks/CustomHooks';

const ProfilePage = () => {
    const { currentUser } = useContext(logged);
    console.log("moi : ", currentUser)
    if (!currentUser) {
        return <div className='text-center non'>Utilisateur non connecté</div>;
    }

    return (
        <div className="profile-container">
            <div className="container vh-100">
                <div className="d-flex justify-content-center align-items-center">
                    <div className="card profile-card">
                        <div className="card-body p-5">
                            {/* En-tête */}
                            <div className="text-center mb-4">
                                <i className="fas fa-user-circle text-primary fa-2x mb-3"></i>
                                <h3 className="card-title fw-bold">Mon Profil</h3>
                                <p className="text-muted">Informations personnelles</p>
                            </div>
                            {/* Informations utilisateur */}
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <div className="info-item">
                                        <i className="fas fa-user me-2 text-primary"></i>
                                        <strong>Prénom:</strong>
                                        <span>{currentUser.firstName}</span>
                                    </div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <div className="info-item">
                                        <i className="fas fa-user me-2 text-primary"></i>
                                        <strong>Nom:</strong>
                                        <span>{currentUser.lastName}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <div className="info-item">
                                        <i className="fas fa-birthday-cake me-2 text-primary"></i>
                                        <strong>Âge:</strong>
                                        <span>{currentUser.age} ans</span>
                                    </div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <div className="info-item">
                                        <i className="fas fa-phone me-2 text-primary"></i>
                                        <strong>Téléphone:</strong>
                                        <span>{currentUser.phone}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-12 mb-3">
                                    <div className="info-item">
                                        <i className="fas fa-envelope me-2 text-primary"></i>
                                        <strong>Email:</strong>
                                        <span>{currentUser.email}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-12 mb-4">
                                    <div className="info-item">
                                        <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                                        <strong>Localisation:</strong>
                                        <span>{currentUser.location}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Boutons d'action */}
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <button className="btn btn-primary w-100 py-2 profile-btn">
                                        <i className="fas fa-edit me-2"></i>
                                        Modifier le profil
                                    </button>
                                </div>
                                <div className="col-md-6">
                                    <button className="btn btn-outline-secondary w-100 py-2">
                                        <i className="fas fa-download me-2"></i>
                                        Télécharger CV
                                    </button>
                                </div>
                            </div>

                            {/* Statistiques */}
                            <div className="row mt-4 pt-4 border-top">
                                <div className="col-4 text-center">
                                    <div className="stat-item">
                                        <h4 className="text-primary mb-1">12</h4>
                                        <small>Projets</small>
                                    </div>
                                </div>
                                <div className="col-4 text-center">
                                    <div className="stat-item">
                                        <h4 className="text-primary mb-1">24</h4>
                                        <small>Abonnés</small>
                                    </div>
                                </div>
                                <div className="col-4 text-center">
                                    <div className="stat-item">
                                        <h4 className="text-primary mb-1">89</h4>
                                        <small>Posts</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;