class DashboardPresenter {
    // Stores the dashboard view and database query use case.
    constructor(view, findObjectUseCase) {
        this.view = view;
        this.findObjectUseCase = findObjectUseCase;
    }

    // Loads dashboard data when the dashboard page mounts.
    componentDidMount() {
        return this.loadDashboardData();
    }

    // Loads products, stock transactions, and sales in parallel.
    async loadDashboardData() {
        this.view.showLoading();

        try {
            const [products, stockTransactions, sales, orders] = await Promise.all([
                this.findObjects("products"),
                this.findObjects("stock"),
                this.findObjects("sales"),
                this.findObjects("orders")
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

    // Queries one collection and returns up to 100 related records.
    findObjects(collection) {
        return this.findObjectUseCase.execute(collection, {
            limit: 100,
            includes: ["all"]
        });
    }

    
}

export default DashboardPresenter;
