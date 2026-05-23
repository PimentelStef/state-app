import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <div className="main-container">

      {/* TOP HEADER */}
      <div className="header-section">

        {/* LEFT LOGO */}
        <div className="logo-box">
          <img
            src="/emblem.png"
            alt="College Logo"
            className="logo-image"
          />
        </div>

        {/* RIGHT TITLE */}
        <div className="title-section">
          <h1>College of Russia</h1>

          <p>
            Complete Enrollment Form
          </p>
        </div>

      </div>

      {/* FORM */}
      <div className="form-section container-fluid">

        {/* FULL NAME */}
        <div className="row align-items-start mb-4">

          <div className="col-lg-3 col-md-3 col-12">
            <label className="left-label">
              Full Name
            </label>
          </div>

          <div className="col-lg-9 col-md-9 col-12">

            <div className="row">

              <div className="col-lg-6 col-md-6 col-12 mb-3">
                <input
                  type="text"
                  className="form-control custom-input"
                />

                <small>First Name</small>
              </div>

              <div className="col-lg-6 col-md-6 col-12 mb-3">
                <input
                  type="text"
                  className="form-control custom-input"
                />

                <small>Last Name</small>
              </div>

            </div>

          </div>

        </div>

        {/* ADDRESS */}
        <div className="row align-items-start mb-4">

          <div className="col-lg-3 col-md-3 col-12">
            <label className="left-label">
              Address
            </label>
          </div>

          <div className="col-lg-9 col-md-9 col-12">

            <input
              type="text"
              className="form-control custom-input mb-3"
            />

            <small>Street Address</small>

            <div className="row mt-3">

              <div className="col-lg-6 col-md-6 col-12 mb-3">
                <input
                  type="text"
                  className="form-control custom-input"
                />

                <small>City</small>
              </div>

              <div className="col-lg-6 col-md-6 col-12 mb-3">
                <input
                  type="text"
                  className="form-control custom-input"
                />

                <small>State/Province</small>
              </div>

            </div>

          </div>

        </div>

        {/* BIRTH DATE */}
        <div className="row align-items-start mb-4">

          <div className="col-lg-3 col-md-3 col-12">
            <label className="left-label">
              Birth Date
            </label>
          </div>

          <div className="col-lg-9 col-md-9 col-12">

            <div className="row">

              <div className="col-lg-4 col-md-4 col-12 mb-3">
                <input
                  type="text"
                  className="form-control custom-input"
                />

                <small>Date</small>
              </div>

              <div className="col-lg-4 col-md-4 col-12 mb-3">
                <input
                  type="text"
                  className="form-control custom-input"
                />

                <small>Month</small>
              </div>

              <div className="col-lg-4 col-md-4 col-12 mb-3">
                <input
                  type="text"
                  className="form-control custom-input"
                />

                <small>Year</small>
              </div>

            </div>

          </div>

        </div>

        {/* GENDER */}
        <div className="row align-items-start mb-4">

          <div className="col-lg-3 col-md-3 col-12">
            <label className="left-label">
              Gender
            </label>
          </div>

          <div className="col-lg-9 col-md-9 col-12">

            <div className="row">

              <div className="col-lg-4 col-md-4 col-12 mb-2">
                <div className="gender-option">
                  <input type="radio" name="gender" />

                  <span>Male</span>
                </div>
              </div>

              <div className="col-lg-4 col-md-4 col-12 mb-2">
                <div className="gender-option">
                  <input type="radio" name="gender" />

                  <span>Female</span>
                </div>
              </div>

              <div className="col-lg-4 col-md-4 col-12 mb-2">
                <div className="gender-option">
                  <input type="radio" name="gender" />

                  <span>N/A</span>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* STUDENT NUMBER */}
        <div className="row align-items-start mb-4">

          <div className="col-lg-3 col-md-3 col-12">
            <label className="left-label">
              Student Number
            </label>
          </div>

          <div className="col-lg-9 col-md-9 col-12">
            <input
              type="text"
              className="form-control custom-input"
            />

            <small>Phone Number</small>
          </div>

        </div>

        {/* EMAIL */}
        <div className="row align-items-start mb-4">

          <div className="col-lg-3 col-md-3 col-12">
            <label className="left-label">
              Student Email
            </label>
          </div>

          <div className="col-lg-9 col-md-9 col-12">
            <input
              type="email"
              className="form-control custom-input"
            />

            <small>example@example.com</small>
          </div>

        </div>

        {/* COMMENTS */}
        <div className="row align-items-start mb-4">

          <div className="col-lg-3 col-md-3 col-12">
            <label className="left-label">
              Additional Comments
            </label>
          </div>

          <div className="col-lg-9 col-md-9 col-12">
            <textarea
              className="form-control custom-textarea"
            ></textarea>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;