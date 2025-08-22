import React, { useEffect } from "react";
import { API_BASE_URL } from "../../config/Config";

const Login: React.FC = () => {
  useEffect(() => {
  
    const token = localStorage.getItem("jwtToken");
    if (token) {

      try {
       
        const payloadBase64 = token.split('.')[1];
        if (payloadBase64) {
          const payload = JSON.parse(atob(payloadBase64));
          const exp = payload.exp * 1000;
          if (Date.now() < exp) {
            window.location.href = "/profile";
            return;
          }
        }
      } catch (error) {
        console.error("Erro ao decodificar token:", error);
      }
      localStorage.removeItem("jwtToken");
    }

    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get("token");

    if (tokenFromUrl) {
      localStorage.setItem("jwtToken", tokenFromUrl);
      window.location.href = "/profile";
    }
  }, []);

  const handleGoogleLogin = () => {
    window.location.href = `${API_BASE_URL}/auth/google`;
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Login com Google</h1>
        <button className="btn-social btn-google" onClick={handleGoogleLogin}>
          <i className="fab fa-google"></i> Entrar com Google
        </button>
      </div>
    </div>
  );
};

export default Login;