import React from "react";
import BasePage from "../../base/BasePage";
import {findObjectUseCase} from "../../usecases/object";
import withRouter from "../../withRouter";
import DashboardPresenter from "./DashboardPresenter";

class Dashboard extends BasePage {
    constructor(props) {
        super(props);
        this.state = {
            loading: true,
            dashboardData: {
                products: [],
                stockTransactions: [],
                sales: [],
                lowStockProducts: [],
                totalSales: 0
            }
        };
        this.presenter = new DashboardPresenter(
            this,
            findObjectUseCase()
        );
    }

    componentDidMount() {
        this.presenter.componentDidMount();
    }

    setDashboardData(dashboardData) {
        this.setState({dashboardData});
    }

    onClickRefresh() {
        this.presenter.loadDashboardData();
    }

    render() {
        const {dashboardData, loading} = this.state;
        const {
            products,
            stockTransactions,
            sales,
            lowStockProducts,
            totalSales
        } = dashboardData;

        if (loading) {
            return (
                <div className="d-flex justify-content-center align-items-center p-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading dashboard...</span>
                    </div>
                </div>
            );
        }

        return (
            <div className="container-fluid p-3 p-lg-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h1 className="fw-bold mb-0">Dashboard</h1>
                    <button
                        type="button"
                        className="btn btn-light"
                        onClick={this.onClickRefresh.bind(this)}
                    >
                        <i className="bi bi-arrow-clockwise me-2"></i>
                        Refresh
                    </button>
                </div>

                <div className="row g-3 mb-4">
                    <SummaryCard
                        title="Products"
                        value={products.length}
                        icon="bi-box-seam"
                        color="primary"
                    />
                    <SummaryCard
                        title="Low Stock"
                        value={lowStockProducts.length}
                        icon="bi-exclamation-triangle"
                        color="danger"
                    />
                    <SummaryCard
                        title="Stock Transactions"
                        value={stockTransactions.length}
                        icon="bi-arrow-left-right"
                        color="success"
                    />
                    <SummaryCard
                        title="Sales"
                        value={sales.length}
                        icon="bi-cart-check"
                        color="warning"
                    />
                    <SummaryCard
                        title="Total Sales"
                        value={`PHP ${totalSales.toLocaleString()}`}
                        icon="bi-cash-stack"
                        color="info"
                    />
                    <SummaryCard
                        title="Stock Transactions"
                        value={stockTransactions.length}
                        icon="bi-arrow-left-right"
                        color="success"
                    />
                </div>

                <div className="card border-0 shadow-sm">
                    <div className="card-header bg-white fw-bold">
                        Low Stock Products
                    </div>
                    <div className="card-body p-0">
                        {lowStockProducts.length === 0 ? (
                            <p className="text-muted p-3 mb-0">
                                No low-stock products.
                            </p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover mb-0">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Current Stock</th>
                                            <th>Minimum Stock</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {lowStockProducts.map(product => (
                                            <tr key={product.id}>
                                                <td>{product.name}</td>
                                                <td>{product.stock_quantity}</td>
                                                <td>{product.min_stock}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }
}

function SummaryCard({title, value, icon, color}) {
    return (
        <div className="col-sm-6 col-lg-4 col-xl">
            <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex align-items-center">
                    <div className={`text-${color} fs-2 me-3`}>
                        <i className={`bi ${icon}`}></i>
                    </div>
                    <div>
                        <div className="text-muted small">{title}</div>
                        <div className="fw-bold fs-4">{value}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default withRouter(Dashboard);
