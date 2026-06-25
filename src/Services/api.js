// Auth
export const Login = "users/login/";
export const Refresh = "users/token/refresh/";
export const VerifyOtp = "users/verify-otp/";
export const CheckUser = "users/check-user/";
export const ForgotPassword = "users/forgot-password/";
export const CreatePassword = "users/create-password/";
export const ResetPassword = "users/reset-password/";
export const AuthCheck = "users/auth_check/";
export const Logout = "users/logout/";
export const OAuthLogin = "users/oauth_login/";

// User management
export const GetUsers = "users/users_api/user/";
export const exportUsers = "users/users_api/user/download_users_xlsx";
export const getPaginatedUsers = "users/get_users_list";
export const userDataDecryption = "users/user-data-decryption/";
export const checkUserExists = "users/check_user_exists_or_not/";
export const userActivation = "users/user-activation/";
export const userDeactivation = "users/user-deactivation/";
export const userPermissions = "users/users_api/user_permissions/";
export const userPermissionAPI = userPermissions;

// Documents
export const Divisions = "documents/entity/";
export const GetAllEntityDivisions = "documents/get_all_entity_divisions/";
export const GetEmailList = "documents/read_email_list/";
export const SendEmail = "documents/send_reply_email/";
export const DocumentUpload = "documents/document_upload/";

// File management
export const getFiles = "filemanagement/files/";
export const getFIles = getFiles;
export const fetchFile = "filemanagement/files/download/";
export const downloadFiles = "filemanagement/download_files/";

// Workflow
export const workflowBankTransaction = "workflow/workflow_bank_transactions/";
export const workListTableData = "workflow/get_workflow_list_id/";
export const workstepUserUpdate = "workflow/workstep_user_update/";
export const getWorkflowList = "workflow/workflow/";
export const userManagementGet = GetUsers;
export const fetchUnreadNotifications = "workflow/fetch_unread_notifications/";
export const markNotificationRead = (id) => `workflow/notifications/${id}/mark_read/`;
export const GetWorkflowDashboardSummary = "workflow/workflow_dashboard/summary/";
export const GetAgingAnalysis = "workflow/workflow_dashboard/aging_analysis/";
export const GetWorkflowTypeBreakdown = "workflow/workflow_dashboard/workflow_type_breakdown/";
export const GetWorkflowOverview = "workflow/workflow_dashboard/overview/";
export const GetTeamActivity = "workflow/workflow_dashboard/team_activity/";
export const GetPendingWorkflowDetails = "workflow/workflow_dashboard/pending_details/";

// Audit
export const commonAudit = "audit/common/";
export const userAuditHistory = "audit/user-history/";
export const workflowAuditHistory = "audit/workflow-history/";
