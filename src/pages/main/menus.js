const productMenus = [
  {
    name: "Products",
    icon: "bi bi-box-seam",
    route: "/collection/products",
  },
  {
    name: "Product Type",
    icon: "bi bi-journal-text",
    route: "/collection/product_types",
  },
  {
    name: "Category",
    icon: "bi bi-journal-richtext",
    route: "/collection/Categories",
  },
  {
    name: "Suppliers",
    icon: "bi bi-people",
    route: "/collection/suppliers",
  },
  {
    name: "Sales",
    icon: "bi bi-cart",
    route: "/sales/sales",
  },
  {
      name: "Stocks",
      icon: "bi bi-graph-up-arrow",
     route: "/stock/stock",
  },
  {
    name: "Orders",
    icon: "bi bi-upc-scan",
    route: "/orders/orders",
  },
  {
    name: "Discount",
    icon: "bi bi-credit-card-2-back",
    route: "/collection/discounts",
  }
];
const userMenus = [
  {
    name: "Users",
    icon: "bi bi-person",
    route: "/collection/users",
  },
  {
    name: "Roles",
    icon: "bi bi-person-gear",
    route: "/collection/roles",
  }
  // ,
  // {
  //   name: "Sessions",
  //   route: "/collection/sessions",
  // }
];

export default [
  {
    name: "Dashboard",
    icon: "bi bi-layout-text-window-reverse",
    route: "/",
  },
  {
    name: "User Management",
    icon: "bi bi-person-lines-fill",
    route: userMenus,
  },
  {
    name: "Product Management",
    icon: "bi bi-people-fill",
    route: productMenus,
  },
];
