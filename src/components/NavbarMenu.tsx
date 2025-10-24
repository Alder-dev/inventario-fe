import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg custom-navbar">
        <div className="container-fluid justify-content-center fw-semibold">
          <NavLink className="navbar-brand fs-1" to="/productos">
            Market Place
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item p-2">
                <NavLink className="nav-link active fs-3" aria-current="page" to="/productos">
                  Productos
                </NavLink>
              </li>
              <li className="nav-item p-2">
                <NavLink className="nav-link fs-3" to="/categorias">
                  Categorias
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
