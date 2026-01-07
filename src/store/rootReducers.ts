import { combineReducers } from "@reduxjs/toolkit";
import roleReducer from "@/modules/role/store/role.slice"
import userReducer from "@/modules/user/store/user.slice"
import providerReducer from "@provider/store/provider.slice"
const rootReducers = combineReducers({
    'role': roleReducer,
    'user': userReducer,
    'provider': providerReducer
})

export default rootReducers;