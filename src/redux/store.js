import { configureStore } from '@reduxjs/toolkit'
import login from "./slice/loginSlice"
import usersList from './slice/usersListSlice'
import user from './slice/userSlice'
import divisions from './slice/divisionsSlice'
import manageUser from './slice/manageUserSlice'
import toggleSideMenu from './slice/SideBarStateSlice';
import notifications from "./slice/NotificationSlice";

export const store = configureStore({
    reducer: {
        login,
        user,
        usersList,
        divisions,
        manageUser,
        toggleSideMenu,
        notifications
    },
})