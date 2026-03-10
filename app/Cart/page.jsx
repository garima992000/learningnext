"use client";
import React from 'react'
import { useSelector } from 'react-redux';

const page = () => {
    const cart=useSelector((state)=>state.cart.items);
    console.log(cart);
  return (
    <div>
      <h1>Cart</h1>
    </div>
  )
}

export default page
