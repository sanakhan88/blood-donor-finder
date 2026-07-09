import { Link } from "react-router-dom";
import { jsPDF } from "jspdf";
import { auth } from "../config/firebaseConfig";
import PageTransition from "../components/PageTransition";
function Dashboard() {

  const user = auth.currentUser;

  const downloadIDCard = () => {
    const doc = new jsPDF();

    doc.setFillColor(220, 53, 69);
    doc.rect(0, 0, 210, 30, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("Blood Donor ID Card", 55, 20);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);

    doc.text(`Name: ${user?.displayName || "Donor"}`, 20, 50);
    doc.text(`Email: ${user?.email}`, 20, 65);
    doc.text("Status: Active Donor", 20, 80);

    doc.save("BloodDonor-ID-Card.pdf");
  };

  return (
    <PageTransition>
    <div className="dashboard">

      <h1>Welcome 👋</h1>

      <h2>{user?.email}</h2>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Blood Group</h3>
          <p>Not Updated</p>
        </div>

        <div className="card">
          <h3>Availability</h3>
          <p>Available ✅</p>
        </div>

        <div className="card">
          <h3>Donations</h3>
          <p>0</p>
        </div>

        <div className="card">
          <h3>Profile Completion</h3>
          <p>40%</p>
        </div>

      </div>

      <div className="dashboard-buttons">

        <Link to="/profile">
          <button>Edit Profile</button>
        </Link>

        <Link to="/find-blood">
          <button>Find Blood</button>
        </Link>

        <Link to="/requests">
          <button>Emergency Requests</button>
        </Link>

        {/* PDF Button */}
        <button
          className="dashboard-btn"
          onClick={downloadIDCard}
        >
          Download PDF ID Card
        </button>

      </div>

    </div>
    </PageTransition>
  );
}

export default Dashboard;