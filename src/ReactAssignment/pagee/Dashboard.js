import { useNavigate } from "react-router-dom";

const Dashboard = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();

  const logoutHandler = () => {
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p>You are logged in ✅</p>

      <button onClick={logoutHandler}>Logout</button>
    </div>
  );
};

export default Dashboard;
