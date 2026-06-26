import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./containers/login";
import ROUTES from "./utils/routes";
import ForgetPassword from "./containers/forgetPassword";
import UserList from "./containers/administration/userMaintainance/usersList";
import ManageUser from "./containers/administration/userMaintainance/manageUser";
import FileManagement from "./Components/FileManagement/FileManagement";
import WorkflowContainer from "./Components/AdministrationWorkflow/Workflow";
import UserPermissionContainer from "./Components/UserPermissionContainer/UserPermissionContainer";
import EmailContainer from "./Components/Email/EmailContainer";
import PublicRoutes from "./PublicRoutes.jsx";
import PrivateRoutes from "./PrivateRoutes.jsx";

const MyRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicRoutes />}>
        <Route path={ROUTES.HOME} element={<Login />} />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.FORGETPASSWORD} element={<ForgetPassword />} />
      </Route>

      <Route element={<PrivateRoutes />}>
        <Route
          path={ROUTES.DOCUMENT_REPOSITORY}
          element={<FileManagement />}
        />
        <Route
          path={ROUTES.EMAIL}
          element={<EmailContainer />}
        />
        <Route
          path={ROUTES.FILE_MANAGEMENT}
          element={<FileManagement />}
        />
        <Route
          path={ROUTES.WORKFLOW_TABLE}
          element={<WorkflowContainer />}
        />
        <Route
          path={ROUTES.UPC}
          element={<UserPermissionContainer />}
        />
        <Route
          path={ROUTES.AUM}
          element={<UserList />}
        />
        <Route
          path={ROUTES.AUMAU}
          element={<ManageUser type="add" />}
        />
        <Route
          path={ROUTES.AUMEU}
          element={<ManageUser type="edit" />}
        />
        <Route
          path={ROUTES.AUMVU}
          element={<ManageUser type="view" />}
        />
        <Route
          path="*"
          element={<Navigate to={ROUTES.DOCUMENT_REPOSITORY} replace />}
        />
      </Route>
    </Routes>
  );
};

export default MyRoutes;
