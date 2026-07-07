import { Link } from "react-router-dom";
import { auth } from "../config/firebaseConfig";
function Dashboard() {
  const user = auth.currentUser;

  return (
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

        <Link to="/become-donor">
          <button>Edit Profile</button>
        </Link>

        <Link to="/findblood">
          <button>Find Blood</button>
        </Link>

        <Link to="/requests">
          <button>Emergency Requests</button>
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;