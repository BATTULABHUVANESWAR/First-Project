function Home() {
  return (
    <div className="container">

      <div className="hero-section">

        <h1>🍲 Food Waste Management System</h1>

        <p>
          Connecting Food Donors and Receivers
          to reduce food wastage and help people in need.
        </p>

      </div>

      <div className="row mt-5">

        <div className="col-md-4 mb-4">

          <div className="card text-center">

            <div className="card-body">

              <h1>🥗</h1>

              <h4>Donate Food</h4>

              <p>
                Share surplus food with those who need it.
              </p>

            </div>

          </div>

        </div>

        <div className="col-md-4 mb-4">

          <div className="card text-center">

            <div className="card-body">

              <h1>📍</h1>

              <h4>Find Donations</h4>

              <p>
                Search available food donations nearby.
              </p>

            </div>

          </div>

        </div>

        <div className="col-md-4 mb-4">

          <div className="card text-center">

            <div className="card-body">

              <h1>♻️</h1>

              <h4>Reduce Waste</h4>

              <p>
                Help create a sustainable community.
              </p>

            </div>

          </div>

        </div>

      </div>

      <div className="footer">

        <hr />

        <p>
          Food Waste Management System © 2026
        </p>

      </div>

    </div>
  );
}

export default Home;