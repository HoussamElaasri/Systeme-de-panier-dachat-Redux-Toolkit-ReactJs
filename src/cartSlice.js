import { configureStore, createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    coupon: "",
    discount: 0,
  },
  reducers: {
    ajouter: (state, action) => {
      const exist = state.items.find(p => p.id === action.payload.id)
      if (exist) exist.qte += 1
      else state.items.push({ ...action.payload, qte: 1 })
    },
    modifier: (state, action) => {
      const item = state.items.find(p => p.id === action.payload.id)
      if (item) item.qte = action.payload.qte
    },
    supprimer: (state, action) => {
      state.items = state.items.filter(p => p.id !== action.payload)
    },
    appliquerCode: (state, action) => {
      if (action.payload === "savem") state.discount = 10;
      else state.discount = 0
    },
  },
});

const store = configureStore({ reducer: cartSlice.reducer })
export const { ajouter, supprimer, modifier , appliquerCode } = cartSlice.actions
export default store