import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

 
  const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login";
};

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🎬 Movie Platform
      </Link>

      

      <div className="nav-links">
        <Link to="/">Home</Link>
        {role === "admin" && (
  <Link to="/add-movie">Add Movie</Link>
)}
{token && (
  <Link to="/profile">
    👤 Profile
  </Link>
)}
        

        {!token ? (
          <>
           <Link to="/login" className="login-button">
  Login
</Link>
            <Link to="/register" className="login-button">
  Register
</Link>
          </>
        ) : (
          <button onClick={logout} className="logout-button">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;