import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faEnvelope,
    faLock,
    faArrowRight,
    faCheck
} from "@fortawesome/free-solid-svg-icons";

import "../style/Login.css";
import React, { useState } from "react";
import { useLogin } from "../hooks/useAuth";
import axios from "axios";

function LoginComponent() {

    const [email, setDataEmail] = useState("");
    const [password, setDataPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");


    const loginMutation = useLogin();
    const navigate = useNavigate();


    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();

        loginMutation.mutate({
            email,
            password

        },
            {
                onSuccess: () => {
                    navigate("/")
                },
                onError: (error) => {
                    if (axios.isAxiosError(error)) {
                    setErrorMessage(error.response?.data?.message);
                }
                }
            }
        )

    }


    return (
        <div className="auth-page">
        
            <div className="auth-info">

                <div className="auth-logo">
                    <div className="auth-logo-icon">
                        TF
                    </div>
                    <span>TaskFlow</span>
                </div>

                <div className="auth-info-content">
                    <h1>
                        İşlerini düzenle,
                        <span> zamanını yönet.</span>
                    </h1>

                    <p>
                        Görevlerini, projelerini ve günlük planlarını
                        tek bir yerde kolayca yönet.
                    </p>

                    <div className="auth-features">

                        <div className="auth-feature">
                            <div className="feature-icon">
                                <FontAwesomeIcon icon={faCheck} />
                            </div>
                            <span>Görevlerini kolayca takip et</span>
                        </div>

                        <div className="auth-feature">
                            <div className="feature-icon">
                                <FontAwesomeIcon icon={faCheck} />
                            </div>
                            <span>Projelerini tek yerden yönet</span>
                        </div>

                        <div className="auth-feature">
                            <div className="feature-icon">
                                <FontAwesomeIcon icon={faCheck} />
                            </div>
                            <span>Gününü daha verimli planla</span>
                        </div>

                    </div>
                </div>

                <div className="auth-info-footer">
                    © 2026 TaskFlow
                </div>

            </div>

            <div className="auth-form-container">

                <div className="auth-form">

                    <div className="mobile-logo">
                        <div className="auth-logo-icon">
                            TF
                        </div>
                        <span>TaskFlow</span>
                    </div>

                    <div className="auth-heading">
                        <h2>Tekrar hoş geldin 👋</h2>
                        <p>TaskFlow hesabına giriş yap.</p>
                    </div>


                    <form onSubmit={handleLogin} >
                         {errorMessage && (<p className="error-message">{errorMessage}</p>)}
                        <div className="form-group">

                            <label>E-posta</label>

                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faEnvelope} className="input-icon"/>

                                <input type="email" placeholder="ornek@email.com" value={email} onChange={(e) => setDataEmail(e.target.value)} 
                                />
                            </div>
                        </div>


                        <div className="form-group">

                            <div className="password-label">
                                <label>Şifre</label>

                                <Link to="#">
                                    Şifremi unuttum
                                </Link>
                            </div>

                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faLock} className="input-icon"/>
                                <input type="password" placeholder="••••••••" value={password} onChange={(e) => setDataPassword(e.target.value)} />
                            </div>

                        </div>


                        <div className="remember-me">

                            <label>
                                <input type="checkbox" />
                                <span>Beni hatırla</span>
                            </label>

                        </div>


                        <button type="submit" className="auth-button" disabled={loginMutation.isPending} >

                            {loginMutation.isPending
                                ? "Giriş yapılıyor..."
                                : "Giriş Yap"}
                            <FontAwesomeIcon icon={faArrowRight}/>
                        </button>

                        {loginMutation.isError && (
                            <p>
                                {loginMutation.error.message}
                            </p>
                        )}

                    </form>


                    <div className="auth-switch">
                        Hesabın yok mu?

                        <Link to="/register">
                            Kayıt Ol
                        </Link>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default LoginComponent;