import BaseFormPresenter from "../../../base/BaseFormPresenter";

class OrderFormPresenter extends BaseFormPresenter {
    onChange(value, field) {
        this.change[field] = value;
        this.object[field] = value;
        this.view.setObject(this.object);
        this.view.setChange(this.change);

        if (field == "quantity" && value && Object.keys(this?.change?.product ?? {}).length > 0) {
            if (this.change.quantity > this.change.product.stock_quantity ){
                this.change.total_cost = "error";
                this.object.total_cost = "error";
            }else{
                console.log("quantity * product" + this.change)
                this.computeTotalAmount(this.change)
            }
        }

        // if (Object.keys(this?.change?.discount ?? {}).length > 0) {
        //     console.log("total_amount * discount" + this.change)
        //     this.computeFinalAmount(this.change)
        // }

        // if (field == "amount_paid" && value) {
        //     console.log("amount paid - final amount" + this.change)
        //     this.computeChange(this.change);
        // }

    }

    computeTotalAmount(change) {
        const productAmount = change.product.selling_price;
        const productQuantity = change.quantity;

        const totalCost = productAmount * productQuantity;
        console.log("totalCost" + totalCost)

        this.change.total_cost = totalCost;
        this.object.total_cost = totalCost;
    }

    async updateQuantity(change) {
        const itemQuantity = change.quantity;
        const productQuantity = change.product.stock_quantity;

        const newQuantity = productQuantity - itemQuantity;
        change.product.stock_quantity = newQuantity;

        await this.upsertUseCase.execute("products", change.product);
    }

    async save() {
        const collection = this.view.getCollectionName();
        if (this.object.id) {
            this.change.id = this.object.id;
            const schema = this.view.getSchema(collection);
            Object.keys(schema.fields).forEach(field => {
                const property = schema.fields[field];
                if (property.change) {
                    this.change[field] = this.change[field] || this.object[field];
                }
            });

        }
        try {
            await this.updateQuantity(this.change);

            const object = await this.upsertUseCase.execute(collection, this.change);
            this.object = object;
            this.change = {};
            this.view.setObject(this.object);

        } catch (error) {
            throw error; // rethrow the error to be caught by the caller
        }
    }

    async submit() {
        if (Object.values(this.change).length === 0) {
            this.view.showSuccessSnackbar("Successfully saved!");
            return;
        }
        try {
            this.view.submitting();
            await this.save();
            this.view.submissionSuccess();
            this.view.showSuccessSnackbar("Successfully saved!");

            this.view.navigateTo("/orders/orders");
        } catch (error) {
            this.view.submissionError(error);
            this.view.showError(error);
        }
    }


}

export default OrderFormPresenter;
