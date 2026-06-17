import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          Food Waste Management
        </Link>

        <div className="navbar-nav ms-auto">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/donor-register">
            Donor Register
          </Link>

          <Link className="nav-link" to="/receiver-register">
            Receiver Register
          </Link>

          <Link className="nav-link" to="/add-donation">
            Donate Food
          </Link>

          <Link className="nav-link" to="/donations">
            Donations
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;