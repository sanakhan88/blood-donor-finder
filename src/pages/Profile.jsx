import { useEffect, useState } from "react";
import { auth, db } from "../config/firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import PageTransition from "../components/PageTransition";


function Profile() {

  const [profile, setProfile] = useState({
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

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {
      const docRef = doc(db, "donors", auth.currentUser.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setProfile(docSnap.data());
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProfile({
      ...profile,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      await updateDoc(doc(db, "donors", auth.currentUser.uid), profile);

      alert("Profile Updated Successfully");
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <PageTransition>
    <div className="profile-container">

      <form className="profile-form" onSubmit={updateProfile}>

        <h2>My Profile</h2>

        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          type="number"
          name="age"
          value={profile.age}
          onChange={handleChange}
          placeholder="Age"
        />

        <select
          name="gender"
          value={profile.gender}
          onChange={handleChange}
        >
          <option>Male</option>
          <option>Female</option>
        </select>

        <select
          name="bloodGroup"
          value={profile.bloodGroup}
          onChange={handleChange}
        >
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
          type="text"
          name="city"
          value={profile.city}
          onChange={handleChange}
          placeholder="City"
        />

        <input
          type="text"
          name="area"
          value={profile.area}
          onChange={handleChange}
          placeholder="Area"
        />

        <input
          type="text"
          name="address"
          value={profile.address}
          onChange={handleChange}
          placeholder="Address"
        />

        <input
          type="text"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          placeholder="Phone"
        />

        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          type="date"
          name="lastDonation"
          value={profile.lastDonation}
          onChange={handleChange}
        />

        <textarea
          name="medicalConditions"
          value={profile.medicalConditions}
          onChange={handleChange}
          placeholder="Medical Conditions"
        ></textarea>

        <label className="checkbox">
          <input
            type="checkbox"
            name="availability"
            checked={profile.availability}
            onChange={handleChange}
          />
          Available for Donation
        </label>

        <button type="submit">
          Update Profile
        </button>

      </form>

    </div>
    </PageTransition>
  );
}

export default Profile;