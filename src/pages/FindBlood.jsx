import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";

function FindBlood() {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);

  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const donorsPerPage = 5;

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "donors"));

      const donorList = [];

      querySnapshot.forEach((doc) => {
        donorList.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setDonors(donorList);
      setFilteredDonors(donorList);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = () => {
    const result = donors.filter((donor) => {
      return (
        (bloodGroup === "" || donor.bloodGroup === bloodGroup) &&
        (city === "" ||
          donor.city.toLowerCase().includes(city.toLowerCase())) &&
        (area === "" ||
          donor.area.toLowerCase().includes(area.toLowerCase())) &&
        donor.availability === true
      );
    });

    setFilteredDonors(result);
    setCurrentPage(1);
  };

  // Pagination Logic
  const indexOfLast = currentPage * donorsPerPage;
  const indexOfFirst = indexOfLast - donorsPerPage;
  const currentDonors = filteredDonors.slice(
    indexOfFirst,
    indexOfLast
  );

  const totalPages = Math.ceil(
    filteredDonors.length / donorsPerPage
  );

  return (
    <PageTransition>
    <div className="findblood-container">

      <h2>Find Blood Donors ❤️</h2>

      <div className="search-box">

        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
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
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          type="text"
          placeholder="Area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />

        <button onClick={handleSearch}>
          Search
        </button>

      </div>

      <div className="donor-grid">

        {currentDonors.length > 0 ? (
          currentDonors.map((donor) => (
            <div className="donor-card" key={donor.id}>

              <h3>{donor.name}</h3>

              <p><strong>Blood:</strong> {donor.bloodGroup}</p>

              <p><strong>City:</strong> {donor.city}</p>

              <p><strong>Area:</strong> {donor.area}</p>

              <p><strong>Phone:</strong> {donor.phone}</p>

              <Link to={`/donor/${donor.id}`}>
                <button>View Profile</button>
              </Link>

            </div>
          ))
        ) : (
          <h3>No Donor Found</h3>
        )}

      </div>

      {totalPages > 1 && (
        <div className="pagination">

          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>

        </div>
      )}

    </div>
    </PageTransition>
  );
}

export default FindBlood;