
import React from 'react'
import { FaIndianRupeeSign } from 'react-icons/fa6'
import { FiShield, FiArrowRight, FiTag, FiTruck } from 'react-icons/fi'

const CartPrice = ({ cart }) => {

  const subtotal = cart?.reduce(
    (total, item) => total + (item.price * item.quantity), 0
  ) || 0

  const shipping = subtotal >= 2999 ? 0 : 99

  const total = subtotal + shipping

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Order Summary
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Review your purchase
          </p>
        </div>

        <span className="text-xs font-bold bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full">
          {cart?.length || 0} Items
        </span>
      </div>

      {/* Price Details */}
      <div className="space-y-4 py-5">

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="font-semibold text-gray-900">
            ₹{subtotal.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500 flex items-center gap-2">
            <FiTruck size={15} />
            Shipping
          </span>

          <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
            {shipping === 0 ? 'FREE' : `₹${shipping}`}
          </span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500 flex items-center gap-2">
            <FiTag size={15} />
            Discount
          </span>
          <span className="font-semibold text-green-600">
            Applied at checkout
          </span>
        </div>

      </div>

      {/* Free Shipping */}
      <div className="bg-orange-50 rounded-lg p-3 mb-5">
        <p className="text-xs text-orange-700 font-medium leading-relaxed">
          {shipping === 0
            ? 'Congratulations! You unlocked free shipping.'
            : `Add ₹${(2999 - subtotal).toLocaleString('en-IN')} more to unlock free shipping.`}
        </p>

        <div className="w-full h-1.5 bg-orange-100 rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-orange-500 rounded-full transition-all"
            style={{ width: `${Math.min((subtotal / 2999) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center border-t border-dashed border-gray-200 pt-5">
        <div>
          <h3 className="text-sm font-bold text-gray-900">
            Total Amount
          </h3>
          <p className="text-[10px] text-gray-400 mt-1">
            Inclusive of applicable charges
          </p>
        </div>

        <p className="flex items-center text-2xl font-extrabold text-gray-900">
          <FaIndianRupeeSign size={17} />
          {total.toLocaleString('en-IN')}
        </p>
      </div>

      {/* Checkout */}
      <button
        disabled={!cart?.length}
        className="w-full mt-6 flex items-center justify-center gap-2 bg-black text-white py-3.5 rounded-lg text-sm font-bold hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
      >
        Proceed To Checkout
        <FiArrowRight size={17} />
      </button>

      <div className="flex items-center justify-center gap-2 mt-4 text-[10px] text-gray-400">
        <FiShield size={14} />
        Secure and safe checkout
      </div>

    </div>
  )
}

export default CartPrice
