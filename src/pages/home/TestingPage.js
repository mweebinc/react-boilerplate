import BaseListPage from "../../base/BaseListPage";
import BaseListPresenter from "../../base/BaseListPresenter";
import { findObjectUseCase, countObjectUseCase, deleteObjectUseCase, upsertUseCase } from "../../usecases/object";
import NavBar from "../../components/Navbar";
import CollectionListPage from "../collection-list/CollectionListPage";

class TestingPage extends BaseListPage {
    constructor(props) {
        super(props);
        this.presenter = new BaseListPresenter(
            this,
            findObjectUseCase(),
            countObjectUseCase(),
            deleteObjectUseCase(),
            upsertUseCase()
        );
    }

    componentDidMount() {
        this.presenter.init();
    }

    render() {
        return (
            <>
                {/* TODO: header */}
                <NavBar className="shadow-sm" />
                <h1>test Page ito</h1>
                <div className="container mx-auto p-4">
                    <h1 className="text-2xl font-bold mb-4">gamong</h1>
                    <CollectionListPage/>
                </div>
            </>
        );
    }
}

export default TestingPage;