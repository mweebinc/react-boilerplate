const employeeMenus = [
  {
    name: "Employees",
    route: "/employees",
  },
  {
    name: "Positions",
    route: "/employees",
  },
];
const userMenus = [
  {
    name: "Lesther's Collection",
    route: "/collection/lesther_collection",
  },
  {
    name: "Gameng's Collection",
    route: "/collection/reign_collection",
  },
  {
    name: "Christian' Collection",
    route: "/collection/christian_collection",
  },
  {
  name:"Juvan's Collection",
  route:"/collection/juvan_felipe"
  }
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
    name: "Employee Management",
    icon: "bi bi-people-fill",
    route: employeeMenus,
  },
];
