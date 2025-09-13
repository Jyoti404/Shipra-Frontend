import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
}

interface WishlistState {
  items: WishlistItem[];
  loading: boolean;
}

const initialState: WishlistState = {
  items: [],
  loading: false,
};

const saveWishlistToStorage = async (items: WishlistItem[]) => {
  try {
    await AsyncStorage.setItem('wishlist', JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save wishlist to storage:', error);
  }
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (!existingItem) {
        state.items.push(action.payload);
        saveWishlistToStorage(state.items);
      }
    },
    
    removeFromWishlist: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveWishlistToStorage(state.items);
    },
    
    toggleWishlistItem: (state, action: PayloadAction<WishlistItem>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        state.items = state.items.filter(item => item.id !== action.payload.id);
      } else {
        state.items.push(action.payload);
      }
      
      saveWishlistToStorage(state.items);
    },
    
    clearWishlist: (state) => {
      state.items = [];
      saveWishlistToStorage([]);
    },
    
    loadWishlistFromStorage: (state, action: PayloadAction<WishlistItem[]>) => {
      state.items = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlistItem,
  clearWishlist,
  loadWishlistFromStorage,
  setLoading,
} = wishlistSlice.actions;

// Thunk to load wishlist from AsyncStorage
export const loadWishlist = () => async (dispatch: any) => {
  try {
    dispatch(setLoading(true));
    const wishlistData = await AsyncStorage.getItem('wishlist');
    if (wishlistData) {
      const wishlistItems = JSON.parse(wishlistData);
      dispatch(loadWishlistFromStorage(wishlistItems));
    }
  } catch (error) {
    console.error('Failed to load wishlist from storage:', error);
  } finally {
    dispatch(setLoading(false));
  }
};

export default wishlistSlice.reducer;