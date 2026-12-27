import { NavLink } from "react-router";

function Navbar(props) {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      {isAuthenticated ? (
        <NavLink
          className="navbar-brand d-none d-lg-inline-block"
          to="/dashboard"
          end
        >
          AC Planner
        </NavLink>
      ) : (
        <NavLink
          className="navbar-brand d-none d-lg-inline-block"
          to="/"
          end
        >
          AC Planner
        </NavLink>
      )}

      <div className="navbar-nav ms-auto flex-nowrap" id="myNavbar">
        <NavLink className="nav-link" to="/bugs" end>
          Bugs
        </NavLink>

        <NavLink className="nav-link" to="/fish" end>
          Fish
        </NavLink>

        <NavLink className="nav-link" to="/fossils" end>
          Fossils
        </NavLink>

        <NavLink className="nav-link" to="/villagers" end>
          Villagers
        </NavLink>

        {!isAuthenticated ? (
          <NavLink className="nav-link" to="/login" end>
            {" "}
            Log In
          </NavLink>
        ) : null}

        {isAuthenticated ? (
          <NavLink
            className="nav-link"
            to="/"
            end
            onClick={props.logout}
          >
            {" "}
            Logout
          </NavLink>
        ) : null}
      </div>
    </nav>
  );
}

export default Navbar;
