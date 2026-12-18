import BasePage from "../../base/BasePage";
import NavBar from "../../components/Navbar";
import Dashboard from "./Dashboard";
import BaseListPage from "../../base/BaseListPage";
import InputFactory from "../../components/InputFactory";
import Table from "../../components/Table"
import { toDisplayCase } from "nq-component";
import { parse } from "nq";
import HomePagePresenter from "./HomePagePresnter";
import { countObjectUseCase, deleteObjectUseCase, findObjectUseCase, getObjectUseCase, upsertUseCase } from '../../usecases/object';


class HomePage extends BasePage {
    constructor(props) {
        super(props);
        this.state = {
            ...this.state,
            bestSeller: null,
            bestSellerLoading: true
        };
        this.presenter = new HomePagePresenter(
            this,
            findObjectUseCase(),
            countObjectUseCase(),
            deleteObjectUseCase(),
            getObjectUseCase(),
            upsertUseCase());
    }

    componentDidMount() {
        this.presenter.bestSeller();
    }

    setBestSeller(bestSeller) {
        this.setState({bestSeller, bestSellerLoading: false});
    }

    render() {
        const {bestSeller, bestSellerLoading} = this.state;
        return (
            <>
                <NavBar className="shadow-sm" />
                <Dashboard/>
                
                <div className="d-grid d-inline-blockmb-3 .w-auto " style={{gridTemplateColumns:"repeat(3, 1fr)"}}>
                    <div className="card m-2 p-2  .w-auto  ">
                        <h1>Best Seller!</h1>
                        <p>{bestSeller ? bestSeller.name : (bestSellerLoading ? "Loading..." : "No sales yet")}</p>
                        {bestSeller && (
                            <small>{bestSeller.quantity} sold</small>
                        )}
                    </div>
                    <div className="card m-2 p-2 .w-auto  ">
                        <h1>Best Seller!</h1>
                        <p>coconut</p>
                    </div>
                    <div className="card m-2 p-2 .w-auto ">
                        <h1>Best Seller!</h1>
                        <p>coconut</p>
                    </div>
                </div>
                <pre>
                    eme 1:
                    best seller na product
                    based on dami ng same product na nabili on da month
                    from orders collection
                </pre>
                <br></br>
                <pre>
                    eme 2:
                    endangered species
                    yung malalapit namn maubos na stock quantity
                    based on stock_quantity=min_stock sa products
                </pre>
                <br></br>
                <pre>
                    eme 3:
                    kita kita
                    basad on final amount ng sales sa araw na yun
                </pre>
                <br></br>
                <pre>
                    eme 4:
                    to be added: expiry ng mga na eexpire na products
                </pre>
                <br></br>
                <pre>
                    eme 5:
                    where when why house
                    nakakabaliw isepen ng collection ng warehouse pwede ba wag na?
                </pre>
                <br></br>
                <pre>
                    eme 6:
                    mga ayaw i add na collection:
                    taxes,
                    promos,
                    puregold card ,
                    cashback?
                </pre>
            </>
        );
    }
}

export default HomePage;