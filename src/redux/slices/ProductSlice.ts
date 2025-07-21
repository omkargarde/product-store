import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { productsData } from "@/data/product-data"
import { TProductData, TCartProductData } from "@/types/product-data.types"

interface ProductsState {
  products: TProductData[]
  cart: TCartProductData[]
}

const initialState: ProductsState = {
  products: productsData,
  cart: []
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ id: number }>) => {
      const { id } = action.payload
      const existingItem = state.cart.find(item => item.id === id)
      
      if (existingItem) {
        // If item already in cart, increment quantity
        existingItem.cart_quantity += 1
      } else {
        // If item not in cart, add it with quantity 1
        const product = state.products.find(p => p.id === id)
        if (product) {
          state.cart.push({ ...product, cart_quantity: 1 })
        }
      }
    },
    removeFromCart: (state, action: PayloadAction<{ id: number }>) => {
      const { id } = action.payload
      const existingItemIndex = state.cart.findIndex(item => item.id === id)
      
      if (existingItemIndex !== -1) {
        state.cart.splice(existingItemIndex, 1)
      }
    },
    updateCartQuantity: (state, action: PayloadAction<{ id: number, quantity: number }>) => {
      const { id, quantity } = action.payload
      const existingItem = state.cart.find(item => item.id === id)
      
      if (existingItem) {
        if (quantity <= 0) {
          // If quantity is 0 or negative, remove the item
          state.cart = state.cart.filter(item => item.id !== id)
        } else {
          // Update the quantity
          existingItem.cart_quantity = quantity
        }
      }
    },
    clearCart: (state) => {
      state.cart = []
    }
  }
})

export const { addToCart, removeFromCart, updateCartQuantity, clearCart } = productsSlice.actions
export default productsSlice.reducer