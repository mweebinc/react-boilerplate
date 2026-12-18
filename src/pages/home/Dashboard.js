import React from "react";
import BasePage from "../../base/BasePage";
import { findObjectUseCase } from "../../usecases/object";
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
                totalSales: 0,
                movementData: {
                    weekly: {sales: [], stock: []},
                    monthly: {sales: [], stock: []},
                    yearly: {sales: [], stock: []}
                }
            }
        };
        this.state.period = "weekly";
        this.presenter = new DashboardPresenter(
            this,
            findObjectUseCase()
        );
    }

    componentDidMount() {
        this.presenter.componentDidMount();
    }

    setDashboardData(dashboardData) {
        this.setState({ dashboardData });
    }

    onClickRefresh() {
        this.presenter.loadDashboardData();
    }

    onChangePeriod(period) {
        this.setState({period});
    }

    render() {
        const { dashboardData, loading } = this.state;
        

        const {
            products,
            stockTransactions,
            sales,
            lowStockProducts,
            totalSales,
            movementData
        } = dashboardData;
        const {period} = this.state;
        const movement = movementData[period];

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
                </div>

                <div className="row g-4 mb-4">
                    <div className="col-lg-6">
                        <MovementCard
                            title="Sale Movement"
                            data={movement.sales}
                            color="#0d6efd"
                            prefix="PHP "
                            period={period}
                            onChangePeriod={this.onChangePeriod.bind(this)}
                        />
                    </div>
                    <div className="col-lg-6">
                        <MovementCard
                            title="Stock Movement"
                            data={movement.stock}
                            color="#198754"
                            period={period}
                            onChangePeriod={this.onChangePeriod.bind(this)}
                        />
                    </div>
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
            </div >
        );
    }
}

function MovementCard({
    title,
    data,
    color,
    prefix,
    period,
    onChangePeriod
}) {
    return (
        <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <span className="fw-bold">{title}</span>
                <PeriodButtons
                    period={period}
                    onChangePeriod={onChangePeriod}
                />
            </div>
            <div className="card-body">
                <MovementChart
                    title={title}
                    data={data}
                    color={color}
                    prefix={prefix}
                />
            </div>
        </div>
    );
}

function PeriodButtons({period, onChangePeriod}) {
    return (
        <div className="btn-group btn-group-sm" role="group">
            {["weekly", "monthly", "yearly"].map(value => (
                <button
                    key={value}
                    type="button"
                    className={`btn ${
                        period === value
                            ? "btn-primary"
                            : "btn-outline-primary"
                    }`}
                    onClick={() => onChangePeriod(value)}
                >
                    {value.charAt(0).toUpperCase() + value.slice(1)}
                </button>
            ))}
        </div>
    );
}

function MovementChart({title, data, color, prefix = ""}) {
    const width = 700;
    const height = 280;
    const plotTop = 25;
    const plotBottom = 205;
    const plotHeight = plotBottom - plotTop;
    const maxValue = Math.max(
        1,
        ...data.map(item => Math.abs(item.value))
    );
    const barWidth = data.length > 0
        ? Math.min(54, (width - 40) / data.length - 12)
        : 0;

    return (
        <div>
            <svg
                viewBox={`0 0 ${width} ${height}`}
                width="100%"
                height="280"
                role="img"
                aria-label={title}
            >
                <line
                    x1="20"
                    y1={plotBottom}
                    x2={width - 20}
                    y2={plotBottom}
                    stroke="#dee2e6"
                />
                {data.map((item, index) => {
                    const slotWidth = (width - 40) / data.length;
                    const x = 20 + index * slotWidth +
                        (slotWidth - barWidth) / 2;
                    const barHeight =
                        Math.abs(item.value) / maxValue * plotHeight;
                    const y = item.value >= 0
                        ? plotBottom - barHeight
                        : plotBottom;

                    return (
                        <g key={`${item.label}-${index}`}>
                            <rect
                                x={x}
                                y={y}
                                width={barWidth}
                                height={Math.max(barHeight, 1)}
                                rx="4"
                                fill={color}
                            >
                                <title>
                                    {item.label}: {prefix}
                                    {item.value.toLocaleString()}
                                </title>
                            </rect>
                            <text
                                x={x + barWidth / 2}
                                y={plotBottom + 22}
                                textAnchor="middle"
                                fontSize="12"
                                fill="#6c757d"
                            >
                                {item.label}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}

function SummaryCard({ title, value, icon, color }) {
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
