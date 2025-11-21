import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    sessionStorage.removeItem("user"); // clear login state
    navigate("/", { replace: true });  // redirect to login
  }, [navigate]);

  return null;
};

export default Logout;
