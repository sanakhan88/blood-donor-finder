import { useEffect, useState } from "react";
import { addDoc, collection, getDocs, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../config/firebaseConfig";
import PageTransition from "../components/PageTransition";

function EmergencyRequests() {
  const [formData, setFormData] = useState({
    patient: "",
    bloodGroup: "",
    hospital: "",
    city: "",
    units: "",
    urgency: "",
    phone: "",
  });

  const [requests, setRequests] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const fetchRequests = async () => {
    const querySnapshot = await getDocs(collection(db, "requests"));

    const list = [];

    querySnapshot.forEach((doc) => {
      list.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    setRequests(list);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "requests"), {
        ...formData,
        createdAt: serverTimestamp(),
      });

      alert("Emergency Request Posted Successfully");

      setFormData({
        patient: "",
        bloodGroup: "",
        hospital: "",
        city: "",
        units: "",
        urgency: "",
        phone: "",
      });

      fetchRequests();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <PageTransition>
    <div className="request-container">

      <h2>Emergency Blood Request</h2>

      <form className="request-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="patient"
          placeholder="Patient Name"
          value={formData.patient}
          onChange={handleChange}
        />

        <select
          name="bloodGroup"
          value={formData.bloodGroup}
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
          type="text"
          name="hospital"
          placeholder="Hospital"
          value={formData.hospital}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
        />

        <input
          type="number"
          name="units"
          placeholder="Blood Units"
          value={formData.units}
          onChange={handleChange}
        />

        <select
          name="urgency"
          value={formData.urgency}
          onChange={handleChange}
        >
          <option value="">Urgency</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <button type="submit">Post Request</button>

      </form>

      <h2 className="request-title">Emergency Requests</h2>

      <div className="request-grid">

        {requests.map((item) => (
          <div className="request-card" key={item.id}>

            <h3>{item.patient}</h3>

            <p><strong>Blood:</strong> {item.bloodGroup}</p>

            <p><strong>Hospital:</strong> {item.hospital}</p>

            <p><strong>City:</strong> {item.city}</p>

            <p><strong>Units:</strong> {item.units}</p>

            <p><strong>Urgency:</strong> {item.urgency}</p>

            <p><strong>Phone:</strong> {item.phone}</p>

          </div>
        ))}

      </div>

    </div>
    </PageTransition>
  );
}

export default EmergencyRequests;