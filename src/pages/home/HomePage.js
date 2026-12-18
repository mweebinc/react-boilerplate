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
                

            </>
        );
    }
}

export default HomePage;