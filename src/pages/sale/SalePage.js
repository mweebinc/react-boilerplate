import React from 'react';
import SalePresenter from './SalePresenter';
import { Button, dialog, InfiniteScroll, Progress } from "nq-component";
import { countObjectUseCase, deleteObjectUseCase, findObjectUseCase, upsertUseCase } from '../../usecases/object';
import withRouter from "../../withRouter";
// import Search from "../../components/Search";
import BaseListPage from "../../base/BaseListPage";
import NavBar from "../../components/Navbar";
import InputFactory from "../../components/InputFactory";
import Table from "../../components/Table"
import { toDisplayCase } from "nq-component";
import { parse } from "nq";

class SalePage extends BaseListPage {
    constructor(props) {
        super(props);
        this.presenter = new SalePresenter(
            this, 
            findObjectUseCase(), 
            countObjectUseCase(), 
            deleteObjectUseCase(), 
            upsertUseCase(),
        )
        this.state = {
            ...this.state,
            loading: true,
            bestSeller: null,
            bestSellerLoading: true,
            dashboardData: {
                products: [],
                stockTransactions: [],
                sales: [],
                lowStockProducts: [],
                totalSales: 0
            }
        };
    }

    componentDidMount() {
        this.presenter.componentDidMount();
    }

    /*when class change*/
    componentDidUpdate(prevProps, prevState) {
        this.presenter.componentDidUpdate(prevProps, prevState);
    }

    closeDialog() {
        dialog.close();
    }

    onClickImport() {
        this.presenter.onClickImport();
    }

    onClickExport() {
        this.presenter.onClickExport();
    }

    onChangeFilter(type, value, field) {
        const where = {};
        switch (type) {
            case "Pointer":
                if (Object.keys(value).length > 0) {
                    where[field] = { id: value.id };
                }
                break;
            case "Boolean":
                where[field] = value;
                break;
            default:
                where[field] = { $regex: value, $options: "i" };
        }
        this.searchSubmit(where);
    }

    setBestSeller(bestSeller) {
        this.setState({ bestSeller, bestSellerLoading: false });
    }

    setDashboardData(dashboardData) {
        this.setState({ dashboardData });
    }

    onClickRefresh() {
        this.presenter.loadDashboardData();
    }

    render() {
        const schema = this.getSchema("sales");
        const { objects, selected, count, loading } = this.state;

        const { bestSeller, bestSellerLoading } = this.state;
        

        const {
            sales,
            totalSales
        } = this.state.dashboardData;
        if (!schema) return <Progress />;
        return (<>
            <NavBar
                action={() => (<div className="dropdown dropstart d-inline-block">
                    <i role="button" data-bs-toggle="dropdown" className="bi bi-three-dots-vertical"></i>
                    <div className="dropdown-menu fs-xs">


                        <button
                            onClick={this.onClickImport.bind(this)}
                            className="dropdown-item py-3">
                            <i className='bi bi-arrow-down-square pe-2' />Import Data
                        </button>
                        <button
                            onClick={this.onClickExport.bind(this)}
                            disabled={selected.length < 1}
                            className="dropdown-item py-3">
                            <i className='bi bi-arrow-up-square pe-2' />Export Data
                        </button>
                        <button
                            onClick={this.onClickDeleteSelected.bind(this)}
                            disabled={selected.length < 1}
                            className="dropdown-item py-3">
                            <i className="bi bi-trash pe-2" />
                            Delete selected
                        </button>
                    </div>
                </div>)} />
            <div className="overflow-auto">
                <InfiniteScroll
                    className="h-100"
                    loadMore={this.loadMore.bind(this)}
                    hasMore={(!loading && count > objects.length)}>
                    <div className="p-3 p-lg-4">
                        <div className="d-flex justify-content-between align-items-center">
                            <h1 className="fw-bold text-capitalize">{schema.label || toDisplayCase("sales")}</h1>
                            <div className="text-nowrap">
                                <span className="ms-2">{selected.length > 0 ? 'Selected: ' : 'Total: '}</span>
                                <span
                                    className="fs-sm text-nowrap">{selected.length > 0 ? selected.length : objects.length}</span>
                                <span className="ms-1">of </span>
                                <span className="fs-sm text-nowrap">{count}</span>
                            </div>
                        </div>
                        <div className="d-flex mt-3">
                            {Object.keys(schema.filters || {}).map(field => {
                                let { type, ...options } = schema.filters[field];
                                return <InputFactory
                                    key={field}
                                    className="ms-1"
                                    type={type}
                                    field={field}
                                    where={{}}
                                    onChange={this.onChangeFilter.bind(this, type)}
                                    {...options}
                                />
                            })}
                        </div>
                        {/* <Search
                            schemas={this.getSchemas()}
                            className="mt-3"
                            onSubmit={this.searchSubmit.bind(this)}
                            fields={Object.keys(schema.fields).reduce((acc, key) => {
                                const properties = schema.fields[key];
                                if (!properties.filter) {
                                    return acc;
                                }
                                acc[key] = properties;
                                return acc;
                            }, {})}/> */}
                            <div className="row g-3 mb-4">


                        <div className="col-sm-6 col-lg-4 col-xl">
                            <div className="card border-0 shadow-sm h-100"  style={{borderRadius:"3px"}}>
                                <div className="card-body d-flex align-items-center">
                                    <div className={`text-blue fs-2 me-3`}>

                                    </div>
                                    <div>
                                        <div className="text-muted small">Best Seller</div>

                                        <div className="fw-bold fs-4"> <i className="bi bi-basket"></i>  {bestSeller?.name || (bestSellerLoading ? "Loading..." : "No sales yet")}</div>
                                        {/* <small>{bestSeller?.quantity} sold</small> */}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-4 col-xl">
                            <div className="card border-0 shadow-sm h-100"  style={{borderRadius:"3px"}}>
                                <div className="card-body d-flex align-items-center">
                                    <div className={`text-blue fs-2 me-3`}>

                                    </div>
                                    <div>
                                        <div className="text-muted small">Sales</div>

                                        <div className="fw-bold fs-4"> <i className="bi bi-piggy-bank"></i>  {sales.length}</div>
                                        <small>   </small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-4 col-xl">
                            <div className="card border-0 shadow-sm h-100" style={{borderRadius:"3px"}}>
                                <div className="card-body d-flex align-items-center">
                                    <div className={`text-blue fs-2 me-3`}>

                                    </div>
                                    <div>
                                        <div className="text-muted small">Total Sales</div>

                                        <div className="fw-bold fs-4"> <i className="bi bi-cash-stack"></i> PHP {totalSales}</div>
                                        <small></small>
                                    </div>
                                </div>
                            </div>
                        </div>
                            </div>
                        <Table
                            fields={schema.fields}
                            objects={objects}
                            selectable
                            collapsable
                            excludeFields={Object.keys(schema.fields)
                                .reduce((acc, key) => {
                                    const options = schema.fields[key];
                                    if (options.read === false) {
                                        acc.push(key);
                                    }
                                    switch (options._type || options.type) {
                                        case 'Relation':
                                        case 'Array':
                                        case 'Object':
                                        case 'File':
                                            acc.push(key);
                                            break;
                                        default:
                                    }
                                    return acc;
                                }, ['acl', 'password'])}
                            selected={selected}
                            onSelect={this.onSelect.bind(this)}
                            onSelectAll={this.onSelectAll.bind(this)}
                            loading={loading}
                            onClickItem={this.onClickItem.bind(this)}
                            className="mt-3"
                            actions={schema._table?.actions.map((action, i) => ({
                                ...action,
                                onClick: this.navigateTo.bind(this, action.navigate + '/' + parse(action.props, { object: objects[i] }))
                            }))}
                        />
                    </div>
                </InfiniteScroll>
            </div>
            <div className="position-fixed bottom-0 end-0 m-4">
                <Button
                    className="btn btn-primary shadow-sm bg-primary"
                    onClick={this.onClickAdd.bind(this)}
                    style={{ width: '50px', height: '50px', borderRadius: '3    px' }}>
                    <i className="bi bi-plus-lg" />
                </Button>
            </div>
        </>);
    }
}

export default withRouter(SalePage);