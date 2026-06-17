import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api";

function FoodDetails() {

    const { id } = useParams();

    const [donation, setDonation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDonation = async () => {

        setLoading(true);
        setError("");

        try {

            const response = await axios.get(`${API_URL}/donation/${id}`);

            setDonation(response.data);

        }
        catch (error) {

            console.error(error);
            setError("Donation details not found.");

        }
        finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchDonation();

    }, [id]);

    const handleRequestFood = async () => {

        try {

            await axios.put(`${API_URL}/request-food/${id}`);
            fetchDonation();

        }
        catch (error) {

            console.error(error);
            alert("Error requesting food");

        }
    };

    const handleUpdateStatus = async () => {

        try {

            await axios.put(`${API_URL}/update-status/${id}`);
            fetchDonation();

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

    if (loading) {

        return (
            <div className="container mt-4">
                <div className="alert alert-info">
                    Loading food details...
                </div>
            </div>
        );
    }

    if (error) {

        return (
            <div className="container mt-4">
                <div className="alert alert-danger">
                    {error}
                </div>
                <Link
                    className="btn btn-outline-success"
                    to="/donations"
                >
                    Back to Donations
                </Link>
            </div>
        );
    }

    return (
        <div className="container mt-4">

            <div className="food-details">

                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-3 mb-4">

                    <div>
                        <h2 className="page-title mb-2">
                            {donation.food_name}
                        </h2>

                        <span className={`badge ${getStatusClass(donation.status)}`}>
                            {donation.status}
                        </span>
                    </div>

                    <Link
                        className="btn btn-outline-secondary"
                        to="/donations"
                    >
                        Back to Donations
                    </Link>

                </div>

                <div className="row g-4">

                    <div className="col-md-7">

                        <h5>Food Information</h5>

                        <p>
                            <strong>Quantity:</strong> {donation.quantity}
                        </p>

                        <p>
                            <strong>Location:</strong> {donation.location}
                        </p>

                        <p>
                            <strong>Expiry Time:</strong> {donation.expiry_time}
                        </p>

                        <p>
                            <strong>Description:</strong>{" "}
                            {donation.description || "No description provided."}
                        </p>

                    </div>

                    <div className="col-md-5">

                        <div className="status-panel">

                            <h5>Donation Actions</h5>

                            <button
                                type="button"
                                className="btn btn-primary w-100 mb-3"
                                onClick={handleRequestFood}
                                disabled={donation.status !== "Available"}
                            >
                                Request Food
                            </button>

                            <button
                                type="button"
                                className="btn btn-warning w-100"
                                onClick={handleUpdateStatus}
                                disabled={donation.status === "Collected"}
                            >
                                Update Status
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default FoodDetails;
