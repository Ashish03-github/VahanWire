import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type UserRoleState = {
    isRequested: boolean,
    providerOffers: Array<any>[]
}
const initialState: UserRoleState = {
    isRequested: false,
    providerOffers: []
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        onServiceRequest(state, action) {
            state.isRequested = action.payload
        },
        setProviderOffers(state, action) {
            state.providerOffers = [...state.providerOffers, action.payload]
        }
    }
});

export const { onServiceRequest, setProviderOffers } = userSlice.actions;
export default userSlice.reducer;