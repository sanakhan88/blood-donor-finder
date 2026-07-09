import { useEffect, useState } from "react";
import PageTransition from "../components/PageTransition";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../config/firebaseConfig";

function Admin() {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    getDonors();
    getRequests();
  }, []);

  const getDonors = async () => {
    const snapshot = await getDocs(collection(db, "donors"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setDonors(data);
  };

  const getRequests = async () => {
    const snapshot = await getDocs(collection(db, "requests"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setRequests(data);
  };

  const deleteDonor = async (id) => {
    if (window.confirm("Delete this donor?")) {
      await deleteDoc(doc(db, "donors", id));
      getDonors();
    }
  };

  const deleteRequest = async (id) => {
    if (window.confirm("Delete this request?")) {
      await deleteDoc(doc(db, "requests", id));
      getRequests();
    }
  };

  return (
    <PageTransition>
    <div className="admin-container">

      <h1>Admin Dashboard</h1>

      <div className="admin-cards">

        <div className="admin-card">
          <h2>{donors.length}</h2>
          <p>Total Donors</p>
        </div>

        <div className="admin-card">
          <h2>{requests.length}</h2>
          <p>Emergency Requests</p>
        </div>

      </div>

      <h2>Registered Donors</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Blood</th>
            <th>City</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {donors.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.bloodGroup}</td>
              <td>{item.city}</td>
              <td>
                <button onClick={() => deleteDonor(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Emergency Requests</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Blood</th>
            <th>Hospital</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((item) => (
            <tr key={item.id}>
              <td>{item.patient}</td>
              <td>{item.bloodGroup}</td>
              <td>{item.hospital}</td>
              <td>
                <button onClick={() => deleteRequest(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
    </PageTransition>
  );
}

export default Admin;