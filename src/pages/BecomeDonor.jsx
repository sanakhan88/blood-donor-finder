import { useState } from "react";
import { auth, db } from "../config/firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import PageTransition from "../components/PageTransition";

function BecomeDonor() {
  const [donor, setDonor] = useState({
    name: "",
    age: "",
    gender: "",
    bloodGroup: "",
    weight: "",
    city: "",
    area: "",
    address: "",
    phone: "",
    email: "",
    lastDonation: "",
    medicalConditions: "",
    availability: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setDonor({
      ...donor,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await setDoc(doc(db, "donors", auth.currentUser.uid), {
        userId: auth.currentUser.uid,
        ...donor,
      });

      alert("Donor Profile Saved Successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <PageTransition>
    <div className="donor-container">

      <form className="donor-form" onSubmit={handleSubmit}>

        <h2>Become a Blood Donor ❤️</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          onChange={handleChange}
        />

        <select
          name="gender"
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <select
          name="bloodGroup"
          onChange={handleChange}
        >
          <option value="">Blood Group</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>AB+</option>
          <option>AB-</option>
          <option>O+</option>
          <option>O-</option>
        </select>

        <input
          type="number"
          name="weight"
          placeholder="Weight"
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          onChange={handleChange}
        />

        <input
          type="text"
          name="area"
          placeholder="Area"
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="date"
          name="lastDonation"
          onChange={handleChange}
        />

        <textarea
          name="medicalConditions"
          placeholder="Medical Conditions"
          onChange={handleChange}
        ></textarea>

        <label className="checkbox">
          <input
            type="checkbox"
            name="availability"
            checked={donor.availability}
            onChange={handleChange}
          />
          Available for Donation
        </label>

        <button type="submit">
          Save Profile
        </button>

      </form>

    </div>
    </PageTransition>
  );
}

export default BecomeDonor;