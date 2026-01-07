import { createSlice } from "@reduxjs/toolkit";

type ProviderRole = {
    isOffered: boolean
}
const initialState = {
    isOffered: false
}

const providerRole = createSlice({
    name: 'provider',
    initialState,
    reducers: {
        onOffer(state, action) {
            state.isOffered = action.payload
        }
    }
});

export const { onOffer } = providerRole.actions;
export default providerRole.reducer