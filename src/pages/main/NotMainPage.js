import React from "react";
import BasePage from "../../base/BasePage.js";
import { Layout, OffCanvas, Loader, LogoHolder } from "nq-component";
import HomePage from "../home/HomePage.js";
import { getCurrentUserUseCase, signOutUseCase } from "../../usecases/user/index.js";
import { getAllSchemasUseCase } from "../../usecases/schema/index.js";
import MainPagePresenter from "./MainPagePresenter.js";
import menus from "./menus.js";
import filterAccess from "./filterAccess.js";
import withRouter from "../../withRouter.js";
import { Routes, Route } from "react-router-dom";
import NotFoundPage from "../notfound/index.js";
import Menus from "./menus.js";
import Menu from "../../components/Menu/index.js";
import TestingPage from "../home/TestingPage.js";

class NotMainPage extends BasePage {
  constructor(props) {
    super(props);
    this.state = {
      ...this.state,
      exampleLoading: false,
      exampleUser: null,
    };
    const currentUserUseCase = getCurrentUserUseCase();
    this.currentUserUseCase = currentUserUseCase;
    this.presenter = new MainPagePresenter(
      this,
      currentUserUseCase,
      signOutUseCase(),
      getAllSchemasUseCase()
    );
  }

  componentDidMount() {
    this.presenter.componentDidMount();
  }

  onClickSignOut() {
    this.presenter.onClickSignOut();
  }

  async onClickUseCaseExample() {
    this.setState({ exampleLoading: true });
    try {
      const user = await this.currentUserUseCase.execute();
      this.setState({ exampleUser: user });
    } catch (error) {
      this.showError(error);
    } finally {
      this.setState({ exampleLoading: false });
    }
  }

  onClickMenu(e, item) {
    e.preventDefault();
    this.navigateTo(item.route, item);
  }

  render() {
    const user = this.getCurrentUser();
    const roles = this.getCurrentRoles();
    if (this.state.loading) {
      // TODO: lodaing 
      return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center ">
          <Loader 
          className="lg flex-column ms-2 border-5 "
          children="abc"/>
        </div>
      );
    }
    return (
      <Layout>
        <Layout.Context.Consumer>
          {(value) => (
            <OffCanvas onSetShow={value.setCollapse} show={value.collapsed}>
              <div className="offcanvas-body">
                <nav className="navbar-dark">
                  <div className="text-center">
                    <h5 className="text-white mt-3">NOT MIKU EXPO</h5>
                    
                    <LogoHolder
                      className="bg-white"
                      textClassName="text-dark"
                      logo={user.picture}
                      name={user.username}
                    />
                    <p className="text-white mt-3">
                      {user.name || user.username} 
                      {/* TODO: hadjchvijkbh */}
                    </p>
                  </div>
                  <hr className="dropdown-divider bg-light" />
                  <Menu
                    onClickItem={this.onClickMenu.bind(this)}
                    menus={menus}
                  /> 
                </nav>
              </div>
              
              <div className="m-3">
                <button
                  className="nav-link text-white btn btn-link"
                  onClick={this.onClickSignOut.bind(this)}
                >
                  <i className="bi bi-power"></i>
                  <span className="ms-2 fw-bold small">Log out</span>
                </button>
              </div>
            </OffCanvas>
          )}
        </Layout.Context.Consumer>
        <main className="vh-100 d-flex flex-column">
          <section className="container py-3">
            <h2>Use-case example</h2>
            <p>Load the signed-in user by executing a use case.</p>
            <button
              className="btn btn-primary"
              disabled={this.state.exampleLoading}
              onClick={this.onClickUseCaseExample.bind(this)}
            >
              {this.state.exampleLoading ? "Loading..." : "Load current user"}
            </button>
            {this.state.exampleUser && (
              <p className="mt-2 mb-0">
                Loaded user:{" "}
                {this.state.exampleUser.name ||
                  this.state.exampleUser.username}
              </p>
            )}
          </section>
          <Routes>
            <Route path="/" element={<TestingPage />} />
            {/* <Route path="/test/*" element={<TestingPage />}/> */}
            
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          {/* TODO: laman nhg dashboard */}
          
        </main>
      </Layout>
    );
  }
}

export default withRouter(NotMainPage);
