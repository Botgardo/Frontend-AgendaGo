import {loginUserAction, registerUserAction} from "./auth";
import { newAppointmentAction, newClientAction, newSaleAction } from "./dashboard";


export const actions = {
    auth:{
        registerUserAction,
        loginUserAction
    },

    dashboard:{
        newAppointmentAction,
        newClientAction,
        newSaleAction
    }
}