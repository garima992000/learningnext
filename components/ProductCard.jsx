"use client";
import { addToCart } from '@/store/cartSlice';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';

const ProductCard = ({product}) => {
    const cart = useSelector((state) => state.cart.items);
console.log("Cart state:", cart);
            // console.log("ProductCard Rendered", product?.title);
        const dispatch=useDispatch();
        const handleClick=()=>{
            console.log("Clicked");
            dispatch(addToCart(product));
        }
  return (
    
      <li>
               <img src={product.images[0]} height="50" width="50" />
               <p>{product.title}</p>
               <p>{product.price}</p>
               <button type="button" onClick={handleClick}>Add to Cart</button>
       </li>
   
  )
}

export default ProductCard
