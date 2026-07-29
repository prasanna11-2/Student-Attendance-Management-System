import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Reports() {

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">
            Attendance Reports
          </h2>

          <div className="row">

            <div className="col-md-4">

              <div className="card shadow text-center p-3">

                <h3>120</h3>

                <p>Total Students</p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card shadow text-center p-3">

                <h3>110</h3>

                <p>Present Today</p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card shadow text-center p-3">

                <h3>91.7%</h3>

                <p>Attendance Percentage</p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default Reports;