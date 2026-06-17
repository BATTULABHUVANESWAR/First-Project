import { useState } from "react";
import axios from "axios";

function AddDonation() {

    const [foodName, setFoodName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [expiryTime, setExpiryTime] = useState("");

    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const response = await axios.post(
            "http://127.0.0.1:5000/api/add-donation",
            {
                foodName,
                quantity,
                description,
                location,
                expiryTime
            }
        );

        alert(response.data.message);

        setFoodName("");
        setQuantity("");
        setDescription("");
        setLocation("");
        setExpiryTime("");

    }
    catch(error){

        console.error(error);

        alert("Error adding donation");
    }
    };
    return (
        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="text-center mb-4">
                    Donate Food
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label>Food Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={foodName}
                            onChange={(e) => setFoodName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Quantity</label>
                        <input
                            type="text"
                            className="form-control"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Description</label>
                        <textarea
                            className="form-control"
                            rows="3"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Location</label>
                        <input
                            type="text"
                            className="form-control"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Expiry Time</label>
                        <input
                            type="datetime-local"
                            className="form-control"
                            value={expiryTime}
                            onChange={(e) => setExpiryTime(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-success w-100"
                    >
                        Add Donation
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddDonation;