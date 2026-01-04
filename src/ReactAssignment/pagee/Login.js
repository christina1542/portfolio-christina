import { useNavigate } from "react-router-dom";

const Login = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate("/dashboard");
  };

  return (
    <div>
      <h2>Login Page</h2>

      <input placeholder="Username" />
      <br />
      <input type="password" placeholder="Password" />
      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
