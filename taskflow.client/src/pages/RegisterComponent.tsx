import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUser,
    faEnvelope,
    faLock,
    faArrowRight,
    faCheck
} from "@fortawesome/free-solid-svg-icons";

import "../style/Register.css";
import { useState, type FormEvent } from "react";
import { useRegister } from "../hooks/useAuth";
import axios from "axios";
import { motion } from "framer-motion";

function RegisterComponent() {

    const [register, setRegister] = useState({ Name: "", Surname: "", Email: "", Password: "" })
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const registerMutation = useRegister();

    const handleRegister = (e: FormEvent) => {

        e.preventDefault();

        registerMutation.mutate(register, { 
            onSuccess:() => { navigate("/login") }, 
            onError:(error) => {if(axios.isAxiosError(error)){setErrorMessage(error.response?.data.message)}}
        });

    }

    return (
        <motion.div className="auth-page"  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

            <div className="auth-info">

                <div className="auth-logo">
                    <div className="auth-logo-icon">
                        TF
                    </div>
                    <span>TaskFlow</span>
                </div>

                <div className="auth-info-content">

                    <h1>
                        Daha düzenli,
                        <span> daha verimli.</span>
                    </h1>

                    <p>
                        TaskFlow ile görevlerini ve projelerini
                        kolayca organize et. Gününü kontrol altına al.
                    </p>

                    <div className="auth-features">

                        <div className="auth-feature">
                            <div className="feature-icon">
                                <FontAwesomeIcon icon={faCheck} />
                            </div>
                            <span>Tüm görevlerini tek yerde yönet</span>
                        </div>

                        <div className="auth-feature">
                            <div className="feature-icon">
                                <FontAwesomeIcon icon={faCheck} />
                            </div>
                            <span>Projelerini kolayca organize et</span>
                        </div>

                        <div className="auth-feature">
                            <div className="feature-icon">
                                <FontAwesomeIcon icon={faCheck} />
                            </div>
                            <span>Günlük planlarını oluştur</span>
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

                        <h2>TaskFlow'a katıl 🚀</h2>

                        <p>
                            Hesabını oluştur ve görevlerini yönetmeye başla.
                        </p>

                    </div>
                    <form onSubmit={handleRegister}>
                    {errorMessage && (<p className="error-message">{errorMessage}</p>)}
                        <div className="form-group">
                            <label>İsim</label>
                            <div className="input-wrapper">
                                <FontAwesomeIcon icon={faUser} className="input-icon"/>
                                <input type="text" placeholder="İsim" value={register.Name} onChange={(e) => setRegister({...register, Name: e.target.value})} />

                            </div>

                        </div>
                        <div className="form-group">

                            <label>Soyisim</label>

                            <div className="input-wrapper">

                                <FontAwesomeIcon
                                    icon={faUser}
                                    className="input-icon"
                                />

                                <input type="text" placeholder="Soyisim" value={register.Surname} onChange={(e) => setRegister({ ...register, Surname: e.target.value })} />

                            </div>

                        </div>


                        {/* Email */}
                        <div className="form-group">

                            <label>E-posta</label>

                            <div className="input-wrapper">

                                <FontAwesomeIcon
                                    icon={faEnvelope}
                                    className="input-icon"
                                />

                                <input
                                    type="email"
                                    placeholder="ornek@email.com" value={register.Email} onChange={(e) => setRegister({ ...register, Email: e.target.value })}
                                />

                            </div>

                        </div>


                        {/* Şifre */}
                        <div className="form-group">

                            <label>Şifre</label>

                            <div className="input-wrapper">

                                <FontAwesomeIcon
                                    icon={faLock}
                                    className="input-icon"
                                />

                                <input
                                    type="password"
                                    placeholder="••••••••" value={register.Password} onChange={(e) => setRegister({ ...register, Password: e.target.value })}
                                />

                            </div>

                        </div>

                        {/* Terms */}
                        <div className="register-terms">

                            <label>

                                <input type="checkbox" />

                                <span>
                                    Kullanım koşullarını ve
                                    gizlilik politikasını kabul ediyorum.
                                </span>

                            </label>

                        </div>


                        <button type="submit" className="auth-button"> 
                        {registerMutation.isPending ? "Hesap oluşturuluyor..." : "Kayıt Ol"}
                            <FontAwesomeIcon icon={faArrowRight} />
                        </button>

                        {registerMutation.isError && (
                            <div className="error-message">
                                Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin.
                            </div>
                        )}

                    </form>


                    <div className="auth-switch">

                        Zaten hesabın var mı?

                        <Link to="/login">
                            Giriş Yap
                        </Link>

                    </div>

                </div>

            </div>

        </motion.div>
    );
}

export default RegisterComponent;