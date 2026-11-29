
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../auth/useAuth'; 

export default function Navbar() {

  const { logout } = useAuth();
  const navigate = useNavigate();
  const linkClass = ({ isActive }) =>
    `rounded px-3 py-2 ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-700 hover:bg-gray-200'
    }`;

  function handleLogout() {
    sessionStorage.removeItem("accessToken");
    console.log('accessToken', sessionStorage.getItem("accessToken"));
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <nav className="flex items-center justify-between bg-amber-700 px-6 py-4 shadow">
      <Link>
        Home
      </Link>
      <div className="flex gap-3">
        <NavLink to="/login" onClick={handleLogout} className={linkClass}>
          Logout
        </NavLink>
      </div>
    </nav>
  );
}
