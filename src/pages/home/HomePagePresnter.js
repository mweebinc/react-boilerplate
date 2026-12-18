import BaseListPresenter from "../../base/BaseListPresenter";

class HomePagePresenter extends BaseListPresenter {
    constructor(view,
        findObjectUseCase,
        countObjectUseCase,
        deleteObjectUseCase,
        upsertUseCase,
        getObjectUseCase) {
        super(view, findObjectUseCase, deleteObjectUseCase);
        this.findObjectUseCase = findObjectUseCase;
        this.countObjectUseCase = countObjectUseCase;
        this.deleteObjectUseCase = deleteObjectUseCase;
        this.upsertUseCase = upsertUseCase;
        this.getObjectUseCase = getObjectUseCase;
    }


    componentDidUpdate(prevProps) {
        const prevClassName = prevProps.params.name;
        const newClassName = this.view.getCollectionName();
        //if collection change
        if (prevClassName !== newClassName) {
            this.init();
            this.getObjects();
        }
    }
    onClickImport() {

    }

    onClickExport() {

    }

    onClickAdd() {
        this.view.navigateTo("/orders/orders/form");
    }

    async bestSeller() {
        try {
            const orders = await this.findObjectUseCase.execute("orders", {
                limit: 0,
                include: ["all"]
            });
            console.log("order", orders)
            const totals = new Map();

            (orders || []).forEach(order => {
                const product = order.name.id;
                if (!product) return;

                const name = typeof product === "string"
                    ? product
                    : product.name;
                if (!name) return;

                const key = typeof product === "object" && product.id
                    ? product.id
                    : name;
                const quantity = Number(order.quantity);
                const sold = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;
                const current = totals.get(key);

                totals.set(key, {
                    name,
                    quantity: (current?.quantity || 0) + sold
                });
            });
            console.log("totals", totals)

            const bestSeller = [...totals.values()].sort((a, b) =>
                b.quantity - a.quantity || a.name.localeCompare(b.name)
            )[0] || null;
            console.log("bestSellerbefore", bestSeller)
            console.log("bestSellerbefore.name", bestSeller?.name)

            const product = await this.findObjectUseCase.execute("products", {where: {id: bestSeller.name}, limit: 1});
            console.log("productName", product)

            const productName = product[0].name;
            console.log("productName.name", productName)

            bestSeller.name = productName;
            console.log("bestSellerafter", bestSeller)

            this.view.setBestSeller(bestSeller);

        } catch (error) {
            this.view.setBestSeller(null);
            this.view.showError(error);
        }
    }
}

export default HomePagePresenter;
