// data/sidebar-data.ts
import {
  faHome,
  faUsers,
  faUserPlus,
  faList,
} from "@fortawesome/free-solid-svg-icons";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export interface DropdownItem {
  id: number;
  target: string;
  iconName: IconDefinition;
  menuName: string;
}

export interface SidebarMenuItem {
  id: number;
  target: string;
  iconName: IconDefinition;
  menuName: string;
  dropDown: DropdownItem[];
}

const sidebarData: SidebarMenuItem[] = [
  {
    id: 1,
    target: "/",
    iconName: faHome,
    menuName: "Dashboard",
    dropDown: [],
  },

  {
    id: 3,
    target: "",
    iconName: faUsers,
    menuName: "Users",
    dropDown: [
      {
        id: 1,
        target: "/users/create",
        iconName: faUserPlus,
        menuName: "Create User",
      },
      {
        id: 2,
        target: "/users/all",
        iconName: faList,
        menuName: "All Users",
      },
    ],
  },
  {
    id: 4,
    target: "",
    iconName: faUsers,
    menuName: "Customers",
    dropDown: [
      {
        id: 1,
        target: "/customers/create",
        iconName: faUserPlus,
        menuName: "Create Customer",
      },
      {
        id: 2,
        target: "/customers/all",
        iconName: faList,
        menuName: "All Customers",
      },
    ],
  },
];

export default sidebarData;
