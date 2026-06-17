import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api";

function Donations() {

    const [donations, setDonations] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDonations = async (searchKeyword = "") => {

        setLoading(true);
        setError("");

        try {

            const endpoint = searchKeyword.trim()
                ? `${API_URL}/search?keyword=${encodeURIComponent(searchKeyword.trim())}`
                : `${API_URL}/donations`;

            const response = await axios.get(endpoint);

            setDonations(response.data);

        }
        catch (error) {

            console.error(error);
            setError("Unable to load donations. Please try again.");

        }
        finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchDonations();

    }, []);

    const handleSearch = (e) => {

        e.preventDefault();
        fetchDonations(keyword);

    };

    const handleClearSearch = () => {

        setKeyword("");
        fetchDonations();

    };

    const handleRequestFood = async (id) => {

        try {

            await axios.put(`${API_URL}/request-food/${id}`);
            fetchDonations(keyword);

        }
        catch (error) {

            console.error(error);
            alert("Error requesting food");

        }
    };

    const handleUpdateStatus = async (id) => {

        try {

            await axios.put(`${API_URL}/update-status/${id}`);
            fetchDonations(keyword);

        }
        catch (error) {

            console.error(error);
            alert("Error updating status");

        }
    };

    const getStatusClass = (status) => {

        if (status === "Available") {
            return "bg-success";
        }

        if (status === "Requested") {
            return "bg-warning text-dark";
        }

        return "bg-secondary";
    };

    return (
        <div className="container mt-4">

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">

                <div>
                    <h2 className="page-title mb-1">
                        Available Food Donations
                    </h2>
                    <p className="text-muted mb-0">
                        View donations, search by food or location, and manage requests.
                    </p>
                </div>

                <Link
                    className="btn btn-success"
                    to="/add-donation"
                >
                    Add Donation
                </Link>

            </div>

            <form
                className="input-group donations-search mb-4"
                onSubmit={handleSearch}
            >
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search donations by food name or location"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />

                <button
                    type="submit"
                    className="btn btn-success donations-search-btn"
                >
                    Search
                </button>

                <button
                    type="button"
                    className="btn btn-outline-secondary donations-clear-btn"
                    onClick={handleClearSearch}
                >
                    Clear
                </button>
            </form>

            {loading && (
                <div className="alert alert-info">
                    Loading donations...
                </div>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {!loading && !error && donations.length === 0 && (
                <div className="alert alert-warning">
                    No donations found.
                </div>
            )}

            <div className="row">

                {donations.map((donation) => (

                    <div
                        className="col-md-4 mb-4"
                        key={donation.id}
                    >

                        <div className="card shadow">

                            <div className="card-body">

                                <div className="d-flex justify-content-between align-items-start gap-3 mb-3">

                                    <h4 className="mb-0">
                                    {donation.food_name}
                                    </h4>

                                    <span className={`badge ${getStatusClass(donation.status)}`}>
                                        {donation.status}
                                    </span>

                                </div>

                                <p>
                                    <strong>Quantity:</strong> {donation.quantity}
                                </p>

                                <p>
                                    <strong>Location:</strong> {donation.location}
                                </p>

                                <p>
                                    <strong>Expiry:</strong> {donation.expiry_time}
                                </p>

                                <div className="d-grid gap-2">

                                    <Link
                                        className="btn btn-outline-success"
                                        to={`/donations/${donation.id}`}
                                    >
                                        Food Details
                                    </Link>

                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={() => handleRequestFood(donation.id)}
                                        disabled={donation.status !== "Available"}
                                    >
                                        Request Food
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-warning"
                                        onClick={() => handleUpdateStatus(donation.id)}
                                        disabled={donation.status === "Collected"}
                                    >
                                        Update Status
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Donations;
