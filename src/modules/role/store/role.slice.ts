import { RoleState, Role } from "@/navigation/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: RoleState = {
    selectedRole: null
}

const roleSlice = createSlice({
    name: 'role',
    initialState,
    reducers: {
        setRole(state, action: PayloadAction<Role>) {
            console.log("Role =>", action.payload)
            state.selectedRole = action.payload
        },
        clearRole(state) {
            console.log("Clear role")
            state.selectedRole = null
        },
    }
})

export const { setRole, clearRole } = roleSlice.actions;
export default roleSlice.reducer