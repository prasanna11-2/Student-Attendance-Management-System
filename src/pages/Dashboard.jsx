import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">Dashboard</h2>

          <div className="row">

            <div className="col-md-3">
              <div className="card shadow text-center p-3">
                <h3>120</h3>
                <p>Total Students</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow text-center p-3">
                <h3>15</h3>
                <p>Total Teachers</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow text-center p-3">
                <h3>95%</h3>
                <p>Attendance</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow text-center p-3">
                <h3>10</h3>
                <p>Low Attendance</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;