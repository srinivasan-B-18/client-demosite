'use client'
import { useAppContext } from '@/context/AppContext'
import React from 'react'
import CartItem from './CartItem'
import CartPrice from './CartPrice'

const CartContent = () => {

    const { products } = useAppContext();

  return products ? (
    <div className='flex flex-col md:grid grid-cols-6 min-h-screen bg-white text-black pt-28 md:pt-32 p-10 gap-10'>
        <div className='col-span-4 flex flex-col gap-4'>
        {
            products.map((product,index) => {
                return (
                    <CartItem product={product} key={index}/>
                )
            })
        }
        </div>
        <div className='col-span-2'>
            <CartPrice/>
        </div>
    </div>
    ) : ( 
    <div className='flex items-center justify-center h-screen bg-white text-black'>
        <h1 className='text-xl font-semibold text-center'>Loading......</h1>
    </div> )
}

export default CartContent