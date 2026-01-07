import { combineReducers } from "@reduxjs/toolkit";
import roleReducer from "@/modules/role/store/role.slice"
import userReducer from "@/modules/user/store/user.slice"

const rootReducers = combineReducers({
    'role': roleReducer,
    'user': userReducer
})

export default rootReducers;