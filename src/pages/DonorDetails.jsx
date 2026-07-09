import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import PageTransition from "../components/PageTransition";
function DonorDetails() {
  const { id } = useParams();

  const [donor, setDonor] = useState(null);

  useEffect(() => {
    getDonor();
  }, []);

  const getDonor = async () => {
    try {
      const docRef = doc(db, "donors", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setDonor(docSnap.data());
      } else {
        alert("Donor not found");
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (!donor) {
    return (
      <div className="loading">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <PageTransition>
    <div className="details-container">

      <div className="details-card">

        <h2>Donor Profile ❤️</h2>

        <div className="detail-row">
          <strong>Name :</strong>
          <span>{donor.name}</span>
        </div>

        <div className="detail-row">
          <strong>Blood Group :</strong>
          <span>{donor.bloodGroup}</span>
        </div>

        <div className="detail-row">
          <strong>Age :</strong>
          <span>{donor.age}</span>
        </div>

        <div className="detail-row">
          <strong>Gender :</strong>
          <span>{donor.gender}</span>
        </div>

        <div className="detail-row">
          <strong>Weight :</strong>
          <span>{donor.weight} Kg</span>
        </div>

        <div className="detail-row">
          <strong>City :</strong>
          <span>{donor.city}</span>
        </div>

        <div className="detail-row">
          <strong>Area :</strong>
          <span>{donor.area}</span>
        </div>

        <div className="detail-row">
          <strong>Address :</strong>
          <span>{donor.address}</span>
        </div>

        <div className="detail-row">
          <strong>Phone :</strong>
          <span>{donor.phone}</span>
        </div>

        <div className="detail-row">
          <strong>Email :</strong>
          <span>{donor.email}</span>
        </div>

        <div className="detail-row">
          <strong>Last Donation :</strong>
          <span>{donor.lastDonation}</span>
        </div>

        <div className="detail-row">
          <strong>Medical Conditions :</strong>
          <span>{donor.medicalConditions}</span>
        </div>

        <div className="detail-row">
          <strong>Availability :</strong>
          <span>
            {donor.availability ? "Available ✅" : "Not Available ❌"}
          </span>
        </div>

        <Link to="/findblood">
          <button className="back-btn">
            Back
          </button>
        </Link>

      </div>

    </div>
    </PageTransition>
  );
}

export default DonorDetails;