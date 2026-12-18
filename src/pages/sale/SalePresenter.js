import BaseListPresenter from "../../base/BaseListPresenter";

class SalePresenter extends BaseListPresenter {
    constructor(view,
                findObjectUseCase,
                countObjectUseCase,
                deleteObjectUseCase,
                upsertUseCase) {
        super(view, findObjectUseCase, countObjectUseCase, deleteObjectUseCase);
        this.findObjectUseCase = findObjectUseCase;
        this.countObjectUseCase = countObjectUseCase;
        this.deleteObjectUseCase = deleteObjectUseCase;
        this.upsertUseCase = upsertUseCase;
    }

    async componentDidMount() {
        this.init();
        await this.getObjects();
        await this.loadDashboardData();
        await this.bestSeller();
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

    onClickAdd(){
       this.view.navigateTo("/sales/sales/form");
    }

    async bestSeller() {
        try {
            const orders = await this.findObjectUseCase.execute("orders", {
                limit: 0,
                include: ["all"]
            });
            const totals = new Map();

            (orders || []).forEach(order => {
                const product = order.name;
                if (!product) return;

                const productId = typeof product === "object" ? product.id : product;
                const name = typeof product === "object" ? product.name : product;
                const key = productId || name;
                if (!key) return;

                const quantity = Number(order.quantity);
                const sold = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;
                const current = totals.get(key);

                totals.set(key, {
                    id: productId,
                    name: name || productId,
                    quantity: (current?.quantity || 0) + sold
                });
            });

            const bestSeller = [...totals.values()].sort((a, b) =>
                b.quantity - a.quantity || a.name.localeCompare(b.name)
            )[0] || null;
            if (!bestSeller) {
                this.view.setBestSeller(null);
                return;
            }

            if (bestSeller.id) {
                const products = await this.findObjectUseCase.execute("products", {
                    where: {id: bestSeller.id},
                    limit: 1
                });
                if (products && products[0] && products[0].name) {
                    bestSeller.name = products[0].name;
                }
            }

            this.view.setBestSeller(bestSeller);
        } catch (error) {
            this.view.setBestSeller(null);
            this.view.showError(error);
        }
    }

    async loadDashboardData() {
        this.view.showLoading();

        try {
            const [products, stockTransactions, sales] = await Promise.all([
                this.findDashboardObjects("products"),
                this.findDashboardObjects("stock"),
                this.findDashboardObjects("sales")
            ]);

            

            // Finds products whose current stock has reached or passed the minimum.
            const lowStockProducts = products.filter(product => {
                const stockQuantity = Number(product.stock_quantity);
                const minimumStock = Number(product.min_stock);
                return Number.isFinite(stockQuantity) &&
                    Number.isFinite(minimumStock) &&
                    stockQuantity <= minimumStock;
            });

            // Adds valid final sale amounts into one dashboard total.
            const totalSales = sales.reduce((total, sale) => {
                const amount = Number(sale.final_amount);
                return total + (Number.isFinite(amount) ? amount : 0);
            }, 0);

            this.view.setDashboardData({
                products,
                stockTransactions,
                sales,
                lowStockProducts,
                totalSales
            });
            this.view.hideLoading();
        } catch (error) {
            this.view.hideLoading();
            this.view.showError(error);
        }
    }

    findDashboardObjects(collection) {
        return this.findObjectUseCase.execute(collection, {
            limit: 100,
            include: ["all"]
        });
    }
}

export default SalePresenter;
