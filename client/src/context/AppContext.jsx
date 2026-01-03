import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, useUser } from '@clerk/clerk-react';
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL

const AppContext = createContext();

export const AppContextProvider = ({children}) =>
{
  const [ searchQuery, setSearchQuery ] = useState( "" );
  const [ products, setProducts ] = useState([]);
  
  //Clerk
  const { user } = useUser();
  const {getToken} = useAuth()


 // Get the user Profile
  const getUser = async()=>{
    try {
      const {data} = await axios.get('/api/user', {headers: {Authorization: 'Bearer ${await getToken()}'}})

      if(data.success){
        setIsOwner(data.role === "owner")
        setCartItems(data.cartData || {})
      }else{
        // Retry fetch user details after 5 seconds
        setTimeout(() => {
          getUser()
        }, 5000);
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // Fetch all products
  const fetchProducts = async ()=>{
    try {
      const {data} = await axios.get('/api/products')
      if(data.success){
        setProducts(data.products)
      }
    } catch (error) {
      toast.error(error.message)
    }
    
  }

  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY;

  //Cart:
  const [ cartItems, setCartItems ] = useState( {} );
  const [ method, setMethod ] = useState( "COD" );
  const delivery_charges = 10; //ten dollars
   //owner
  const [ isOwner, setIsOwner ] = useState( false );

  //adding products to the cart:
  const addToCart = (itemId, size) =>
  {
    if ( !size ) {return toast.error( "you have to select a size first" )}
    let cartInfo = structuredClone( cartItems )
    cartInfo[ itemId ] = cartInfo[ itemId ] || {}
    cartInfo[ itemId ][ size ] = ( cartInfo[ itemId ][ size ] || 0 ) + 1
    setCartItems( cartInfo )
    toast.success("Added to cart!");
  }

  //Cart Count:
  const cartCount = () =>
  {
    let count = 0 
    for ( const itemId in cartItems )
    {
      for ( const size in cartItems[ itemId ] )
      {
        count += cartItems[itemId][size]
      }
    }
    return count;
  }
  
  //Udating Cart Quantity:
  const updateQuantity = ( itemId, size, quantity ) =>
  {
    let cartData = structuredClone( cartItems )
    cartData[ itemId ][ size ] = quantity
    setCartItems(cartData)
  }

  // Get Cart Amount:
  const getCartAmount = ()=>{
  let total = 0;
  for (const itemId in cartItems) {
    const product = products.find(p=>p._id===itemId);
        if (product) {
      for (const size in cartItems[itemId]) {
        const quantity = cartItems[ itemId ][ size ];
        
        if (quantity > 0) {
          //Added a fallback (|| 0) to prevent NaN errors
          total += (product.price[size] || 0) * quantity;
        }
      }
    }
  }
  return total;
};
  // القيمة اللي هتتبعت للـ context
  
  // fetch all products
  const fetchProducts = async () => {
    setProducts(DummyProducts);
  };

  useEffect(()=>{
    if(user){
      getUser()
    }

  }, [user])
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  const value = { user, navigate, products, currency, searchQuery, setSearchQuery, cartItems, setCartItems, method, setMethod, delivery, addToCart, cartCount, updateQuantity, getCartAmount, isOwner, setIsOwner, fetchProducts, axios, getToken };
  
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const UseAppContext = () => useContext(AppContext);
