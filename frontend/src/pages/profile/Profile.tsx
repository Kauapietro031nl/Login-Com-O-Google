import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../../config/Config";
import './Profile.css'
interface User {
  uuid: string;
  email: string;
  name: string;
  googleId: string;
}

const Profile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (!token) {
      window.location.href = "/login";
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          localStorage.removeItem("jwtToken");
          window.location.href = "/login";
          return;
        }

        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error("Erro ao buscar perfil:", err);
        localStorage.removeItem("jwtToken");
        window.location.href = "/login";
      }
    };

    fetchProfile();
  }, []);

  if (!user) {
    return <div>Carregando perfil...</div>;
  }

  return (
    <div className="profile-container">
      <h1>Perfil</h1>
      <p><strong>Nome:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>UUID:</strong> {user.uuid}</p>
      <p><strong>Google ID:</strong> {user.googleId}</p>

      <button
        onClick={() => {
          localStorage.removeItem("jwtToken");
          window.location.href = "/login";
        }}
      >
        Sair
      </button>
    </div>
  );
};

export default Profile;
