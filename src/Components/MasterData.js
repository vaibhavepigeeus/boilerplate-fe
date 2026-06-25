import ROUTES from "../utils/routes";
import { FourSquares } from "../assets/icons";

export const masterData = {
  Administration: [
    {
      id: 1,
      name: "User",
      path: ROUTES.AUM,
      rolesCanAccess: ["system admin", "manager"],
      icon: <FourSquares />,
    },
    {
      id: 2,
      name: "User Permission",
      path: ROUTES.UPC,
      rolesCanAccess: ["system admin", "manager", "lead role"],
      icon: <FourSquares />,
    },
    {
      id: 3,
      name: "Workflow User Management",
      path: ROUTES.WORKFLOW_TABLE,
      rolesCanAccess: ["system admin", "manager", "lead role"],
      icon: <FourSquares />,
    },
  ],
};
