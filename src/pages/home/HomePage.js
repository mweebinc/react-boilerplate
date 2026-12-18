import BasePage from "../../base/BasePage";
import NavBar from "../../components/Navbar";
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

            </>
        );
    }
}

export default HomePage;