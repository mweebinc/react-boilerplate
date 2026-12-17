import React from "react";
import BasePage from "../../base/BasePage";
import { Layout, OffCanvas, Loader, LogoHolder } from "nq-component";
import HomePage from "../home/HomePage";
import { getCurrentUserUseCase, signOutUseCase } from "../../usecases/user";
import { getAllSchemasUseCase } from "../../usecases/schema/";
import MainPagePresenter from "./MainPagePresenter";
import menus from "./menus.js";
import filterAccess from "./filterAccess.js";
import withRouter from "../../withRouter";
import { Routes, Route } from "react-router-dom";
import NotFoundPage from "../notfound";
import Menus from "./menus.js";
import Menu from "../../components/Menu/index.js";

import SalePage from "../sale/SalePage.js";
import SaleFormPage from "../sale/form/SaleFormPage.js";

import OrderPage from "../order/OrderPage.js";
import OrderFormPage from "../order/form/OrderFormPage.js";


import CollectionListPage from "../collection-list/CollectionListPage.js";
import CollectionFormPage from "../collection-form/CollectionFormPage.js";

import StockPage from "../stock/StockPage.js";
import StockFormPage from "../stock/form/StockFormPage.js"

class MainPage extends BasePage {
  constructor(props) {
    super(props);
    this.presenter = new MainPagePresenter(
      this,
      getCurrentUserUseCase(),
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

  onClickMenu(e, item) {
    e.preventDefault();
    this.navigateTo(item.route, item);
  }

  render() {
    const user = this.getCurrentUser();
    console.log("USER: ", user)
    const roles = this.getCurrentRoles();
    console.log("this.state.loading", this.state.loading)
    if (this.state.loading) {
      return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center ">
          <Loader />
        </div>
      );
    }
    return (
      <Layout>
        <Layout.Context.Consumer>
          {(value) => (
            <OffCanvas onSetShow={value.setCollapse} show={value.collapsed} style={{ backgroundImage: "linear-gradient(180deg, #25267d)", boxShadow: "none", border: "none" }}>
              <div className="offcanvas-body" style={{ backgroundImage: "linear-gradient(180deg, #25267d)", boxShadow: "none", border: "none" }}>
                <nav className="navbar-dark">
                  <div className="text-center">
                    <LogoHolder
                      className="bg-white"
                      textClassName="text-dark"
                      logo={user.picture}
                      name={user.username}
                    />
                    <p className="text-white mt-3">
                      {user.name || user.username}
                    </p>
                  </div>
                  <hr className="dropdown-divider bg-light" />
                  <Menu
                    onClickItem={this.onClickMenu.bind(this)}
                    menus={menus}
                  />
                </nav>  
              </div>
              <div className="m-3"
                // style={{ backgroundColor: " #6257C7" }}
                >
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
        <main className="vh-100 d-flex flex-column"
          style={{
            backgroundImage: `
              linear-gradient(
                to bottom,
                rgba(247, 244, 241, 1) 0%,
                rgba(247, 244, 241, 1) 30%,
                rgba(247, 244, 241, 0.5) 100%
              ),
              url('../../../bg-canvas.jpg')
            `,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom"
          }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/users" element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />

            <Route path="/collection/:name" element={<CollectionListPage/>}/>
            <Route path="/collection/:name/form" element={<CollectionFormPage/>}/>
            <Route path="/collection/:name/form/:id" element={<CollectionFormPage/>}/>

            <Route path="/sales/:name" element={<SalePage/>}/>
            <Route path="/sales/:name/form" element={<SaleFormPage/>}/>
            <Route path="/sales/:name/form/:id" element={<SaleFormPage/>}/>
            
            <Route path="/orders/:name" element={<OrderPage />} />
            <Route path="/orders/:name/form" element={<OrderFormPage />} />
            <Route path="/orders/:name/form/:id" element={<OrderFormPage />} />


            <Route path="/stock/:name" element={<StockPage/>}/>
            <Route path="/stock/:name/form" element={<StockFormPage/>}/>

          </Routes>
        </main>
      </Layout>
    );
  }
}

export default withRouter(MainPage);