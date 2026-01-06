import { combineReducers } from "@reduxjs/toolkit";
import roleReducer from "@/modules/role/store/role.slice"

const rootReducers = combineReducers({
    'role': roleReducer
})

export default rootReducers;