import BaseFormPresenter from "../../../base/BaseFormPresenter";

class StockFormPresenter extends BaseFormPresenter {
  onChange(value, field) {
    this.object[field]= value;
    this.change[field]= value;
    this.view.setObject(this.object);
    this.view.setChange(this.change); 
    console.log("this view", this.object)
    console.log("this change", this.change)
    // this.view.sampleFunction()
}
sampleFunction1(){
    alert("object")
}

async updateQuantity(change = {}) {
    const values = { ...this.object, ...change };
    const product = values.product;
    const quantity = Number(values.quantity);
    const transactionType = values.transactionType;

    if (!product) {
        throw new Error("Select a product.");
    }

    if (!Number.isFinite(quantity) || quantity <= 0) {
        throw new Error("Quantity must be a positive number.");
    }

    if (transactionType !== "stock-in" && transactionType !== "stock-out") {
        throw new Error("Transaction type must be stock-in or stock-out.");
    }

    const currentQuantity = Number(product.stock_quantity);
    const amount = transactionType === "stock-in" ? quantity : -quantity;
    const newStock = currentQuantity + amount;

    if (!Number.isFinite(currentQuantity) || newStock < 0) {
        throw new Error("Insufficient or invalid product stock.");
    }
   
    const updatedProduct = { ...product, stock_quantity: newStock };
     console.log("updated",updatedProduct)
     await this.upsertUseCase.execute("products", updatedProduct);
     change.product = updatedProduct;
}

async save() {
    const collection = this.view.getCollectionName();
    await this.updateQuantity(this.change);
    const object = await this.upsertUseCase.execute(collection, this.change);
    this.object = object;
    this.change = {};
    this.view.setObject(this.object);
    this.view.navigateBack()
}

}

export default StockFormPresenter;
