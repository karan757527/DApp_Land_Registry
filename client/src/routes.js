import buyerProfile from "./views/buyerProfile";
import Dashboard from "./views/Dashboard";
import viewImage from "./views/viewImage";
import OwnedLands from "./views/OwnedLands";
import MakePayment from "./views/MakePayment";
import updateBuyer from "./views/updateBuyer";
import Help from "./Help";

var routes = [
  {
    path: "/dashboard",
    name: "Dashboard",
    rtlName: "Dashboard",
    icon: "tim-icons icon-chart-pie-36",
    component: Dashboard,
    layout: "/admin",
  },
  {
    path: "/buyerProfile",
    name: "Buyers Profile",
    rtlName: "Buyers Profile",
    icon: "tim-icons icon-single-02",
    component: buyerProfile,
    layout: "/admin",
  },
  {
    path: "/viewImage",
    name: "Land Gallery",
    rtlName: "land Gallery",
    icon: "tim-icons icon-image-02",
    component: viewImage,
    layout: "/admin",
  },
  {
    path: "/OwnedLands",
    name: "Owned Lands",
    rtlName: "Owned Lands",
    icon: "tim-icons icon-bank",
    component: OwnedLands,
    layout: "/admin",
  },
  {
    path: "/MakePayment",
    name: "Make Payment",
    rtlName: "Make Payment",
    icon: "tim-icons icon-money-coins",
    component: MakePayment,
    layout: "/admin",
  },
  {
    path: "/Help",
    name: "Help",
    rtlName: "Help",
    icon: "tim-icons icon-single-02",
    component: Help,
    layout: "/admin",
  },
  {
    path: "/updateBuyer",
    name: "",
    rtlName: "updateBuyer",
    icon: "tim-icons",
    component: updateBuyer,
    layout: "/admin",
  },
];
export default routes;
