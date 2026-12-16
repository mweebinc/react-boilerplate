const productMenus = [
  {
    name: "Products",
     route: "/collection/products",
  },
  {
    name: "Product Type",
     route: "/collection/product_types",
  },
  {
    name: "Category",
     route: "/collection/Categories",
  },
  {
    name: "Suppliers",
     route: "/collection/suppliers",
  },
  {
    name: "Sales",
     route: "/sales/sales",
  },
  {
      name: "Stocks",
     route: "/stock/stock",
  },
  {
     name: "Discount",
     route: "/collection/discounts",
  }
];
const userMenus = [
  {
    name: "Users",
    route: "/collection/users",
  },
  {
    name: "Roles",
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
    icon: "bi bi-layout-text-window-rev erse",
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
