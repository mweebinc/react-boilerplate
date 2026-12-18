import React from "react";
import { Link } from "react-router-dom";
import BasePage from "../../base/BasePage";
import SignUpPresenter from "./SignUpPresenter";
import { signUpUseCase } from "../../usecases/user";
import { updateObjectUseCase } from "../../usecases/object";
import { Button, InputString, InputNumber, InputPassword } from "nq-component";
import withRouter from "../../withRouter";

class SignUpPage extends BasePage {
  constructor(props) {
    super(props);
    this.presenter = new SignUpPresenter(
      this,
      signUpUseCase(),
      updateObjectUseCase()
    );
    this.state = { user: {}, progress: false };
  }

  showProgress() {
    this.setState({ progress: true });
  }

  hideProgress() {
    this.setState({ progress: false });
  }

  formSubmit(e) {
    e.preventDefault();
    this.presenter.submit(this.state.user);
  }

  render() {
    const { user } = this.state;
    return (
      <div className="vh-100"
      style={{
          backgroundImage: `
      linear-gradient(
        to bottom,
        rgba(247, 244, 241, 1) 0%,
        rgba(247, 244, 241, 0) 100%
      ),
      url('../../../bg-canvas.jpg')
    `,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom"
        }}>
        <div className="d-flex h-100">
          <div className="m-auto container p-3 px-lg-5 py-lg-4">
            <div className="bg-white shadow rounded p-3 px-lg-5 py-lg-4">
              <div className="row">
                <div className="col-md-6 border-end border-1">
                  <div className="h-100 d-flex align-items-center">
                    <div className="text-center p-3 w-100">
                      <img
                        className="img-fluid login-img mb-3 w-50"
                        src="/logo-recolored (1).png"
                      />
                      <h1 className="fw-bold" style={{color:"#25267d"}}>INVENTORY</h1>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 p-3 px-lg-5 py-lg-4">
                  <h2 className="fw-bold mb-3"  style={{color:"#25267d"}}>Register</h2>
                  <form onSubmit={this.formSubmit.bind(this)}>
                    <div className="row g-3 mb-3">
                      <div className="col-md-12">
                        <label className="form-label fs-sm">Full Name</label>
                        <InputString
                          required
                          className="form-control"
                          field="name"
                          placeholder="e.g. Juan Dela Cruz"
                          type="text"
                          object={user}
                        />
                      </div>
                      <div className="col-md-12">
                        <label className="form-label fs-sm">
                          Email Address
                        </label>
                        <InputString
                          required
                          type="email"
                          autoComplete="nope"
                          className="form-control"
                          placeholder="e.g. username@domain.com"
                          field="email"
                          object={user}
                        />
                      </div>
                      <div className="col-md-12">
                        <label className="form-label fs-sm">Mobile No.</label>
                        <InputNumber
                          autoComplete="nope"
                          className="form-control"
                          placeholder="e.g. 09987654321"
                          parse={false}
                          field="mobile"
                          object={user}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fs-sm">Password</label>
                        <InputPassword
                          required
                          className="form-control"
                          placeholder="Password"
                          field="password"
                          object={user}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fs-sm">
                          Confirm Password
                        </label>
                        <InputPassword
                          required
                          className="form-control"
                          placeholder="Password"
                          field="confirmPassword"
                          object={user}
                        />
                      </div>
                      <div className="col-md-12">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="signup_cb_terms"
                          />
                          <label
                            className="form-check-label fs-xs"
                            htmlFor="signup_cb_terms"
                          >
                            By submitting this form, you agree to our
                            <br />
                            <Link to="/terms" target="_blank">
                              Terms and Conditions.
                            </Link>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="text-center mb-3">
                      <Button
                        progress={this.state.progress}
                        type="submit"
                        className="btn btn-primary w-50"
                        style={{color:"#25267d"}}
                      >
                        {this.state.progress ? "Please wait..." : "SIGNUP"}
                      </Button>
                    </div>
                    <div className="text-center">
                      <span className="fs-sm">
                        Already have an account?
                        <Link to="/signin" className="ms-1">
                          Sign in
                        </Link>
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(SignUpPage);
