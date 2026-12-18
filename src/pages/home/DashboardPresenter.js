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
            const [products, stockTransactions, sales] = await Promise.all([
                this.findObjects("products"),
                this.findObjects("stock"),
                this.findObjects("sales")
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

            const movementData = this.createMovementData(
                sales,
                stockTransactions
            );

            this.view.setDashboardData({
                products,
                stockTransactions,
                sales,
                lowStockProducts,
                totalSales,
                movementData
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

    createMovementData(sales, stockTransactions) {
        return {
            weekly: this.createPeriodMovement(
                "weekly",
                sales,
                stockTransactions
            ),
            monthly: this.createPeriodMovement(
                "monthly",
                sales,
                stockTransactions
            ),
            yearly: this.createPeriodMovement(
                "yearly",
                sales,
                stockTransactions
            )
        };
    }

    createPeriodMovement(period, sales, stockTransactions) {
        const buckets = this.createPeriodBuckets(period);
        const salesMovement = buckets.map(bucket => ({
            label: bucket.label,
            value: 0
        }));
        const stockMovement = buckets.map(bucket => ({
            label: bucket.label,
            value: 0
        }));

        sales.forEach(sale => {
            const date = this.getRecordDate(sale);
            const key = this.getPeriodKey(date, period);
            const index = buckets.findIndex(bucket => bucket.key === key);
            if (index < 0) return;

            const amount = Number(sale.final_amount ?? sale.total_amount);
            salesMovement[index].value +=
                Number.isFinite(amount) ? amount : 0;
        });

        stockTransactions.forEach(transaction => {
            const date = this.getRecordDate(transaction);
            const key = this.getPeriodKey(date, period);
            const index = buckets.findIndex(bucket => bucket.key === key);
            if (index < 0) return;

            stockMovement[index].value +=
                this.getStockMovement(transaction);
        });

        return {
            sales: salesMovement,
            stock: stockMovement
        };
    }

    createPeriodBuckets(period) {
        const now = new Date();
        const buckets = [];
        const count = period === "weekly" ? 7 :
            period === "monthly" ? 12 : 5;

        for (let offset = count - 1; offset >= 0; offset--) {
            const date = new Date(now);

            if (period === "weekly") {
                date.setDate(now.getDate() - offset);
                buckets.push({
                    key: this.getPeriodKey(date, period),
                    label: date.toLocaleDateString(undefined, {
                        weekday: "short"
                    })
                });
            } else if (period === "monthly") {
                date.setDate(1);
                date.setMonth(now.getMonth() - offset);
                buckets.push({
                    key: this.getPeriodKey(date, period),
                    label: date.toLocaleDateString(undefined, {
                        month: "short"
                    })
                });
            } else {
                date.setMonth(0);
                date.setDate(1);
                date.setFullYear(now.getFullYear() - offset);
                buckets.push({
                    key: this.getPeriodKey(date, period),
                    label: String(date.getFullYear())
                });
            }
        }

        return buckets;
    }

    getRecordDate(record) {
        const value = record.created ??
            record.createdAt ??
            record.updated ??
            record.updatedAt ??
            record.date;
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? null : date;
    }

    getPeriodKey(date, period) {
        if (!date) return "";

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        if (period === "weekly") return `${year}-${month}-${day}`;
        if (period === "monthly") return `${year}-${month}`;
        return String(year);
    }

    getStockMovement(transaction) {
        const transactionType =
            transaction.transactionType ??
            transaction.transaction_type ??
            transaction.type;
        const direction = transactionType === "stock-out" ? -1 : 1;
        const items = this.getStockItems(transaction);

        if (items.length === 0) {
            const quantity = Number(
                transaction.quantity ??
                transaction.qty ??
                transaction.amount
            );
            return Number.isFinite(quantity) ? quantity * direction : 0;
        }

        return items.reduce((total, item) => {
            const quantity = Number(
                item.quantity ??
                item.qty ??
                item.amount
            );
            return total + (Number.isFinite(quantity) ? quantity : 0);
        }, 0) * direction;
    }

    getStockItems(transaction) {
        if (!Array.isArray(transaction.items)) {
            return [];
        }

        return transaction.items.flatMap(item => {
            if (Array.isArray(item.name)) {
                return item.name;
            }
            return [item];
        });
    }
}

export default DashboardPresenter;
