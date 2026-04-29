import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout({ setIsAuthenticated }) {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    navigate("/"); // 👈 Redirect to home page instead of login
  }, [navigate, setIsAuthenticated]);

  return null;
}
