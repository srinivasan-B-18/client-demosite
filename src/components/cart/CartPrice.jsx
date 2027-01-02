
'use client'

import { useRouter } from 'next/navigation'
import { FaIndianRupeeSign } from 'react-icons/fa6'
import { FiShield, FiArrowRight, FiTag, FiTruck } from 'react-icons/fi'

const CartPrice = ({ cart = [] }) => {
  const router = useRouter()

  const subtotal = cart.reduce(
    (total, item) => total + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  )

  const shipping = subtotal >= 2999 || subtotal === 0 ? 0 : 99
  const total = subtotal + shipping
  const remaining = Math.max(2999 - subtotal, 0)
  const progress = Math.min((subtotal / 2999) * 100, 100)

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
          <p className="mt-1 text-xs text-gray-400">Review your purchase</p>
        </div>

        <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600">
          {cart.length} Items
        </span>
      </div>

      <div className="space-y-4 py-5">

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="font-semibold text-gray-900">
            ₹{subtotal.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-gray-500">
            <FiTruck size={15} />
            Shipping
          </span>

          <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
            {shipping === 0 ? 'FREE' : `₹${shipping}`}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-gray-500">
            <FiTag size={15} />
            Discount
          </span>
          <span className="font-semibold text-green-600">Applied at checkout</span>
        </div>

      </div>

      <div className="mb-5 rounded-lg bg-orange-50 p-3">
        <p className="text-xs font-medium leading-relaxed text-orange-700">
          {subtotal === 0
            ? 'Add products to your cart.'
            : shipping === 0
              ? 'Congratulations! You unlocked free shipping.'
              : `Add ₹${remaining.toLocaleString('en-IN')} more to unlock free shipping.`}
        </p>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-orange-100">
          <div
            className="h-full rounded-full bg-orange-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-5">
        <div>
          <h3 className="text-sm font-bold text-gray-900">Total Amount</h3>
          <p className="mt-1 text-[10px] text-gray-400">
            Inclusive of applicable charges
          </p>
        </div>

        <p className="flex items-center text-2xl font-extrabold text-gray-900">
          <FaIndianRupeeSign size={17} />
          {total.toLocaleString('en-IN')}
        </p>
      </div>

      <button
        disabled={!cart.length}
        onClick={() => router.push('/checkout')}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-black py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Proceed To Checkout
        <FiArrowRight size={17} />
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-gray-400">
        <FiShield size={14} />
        Secure and safe checkout
      </div>

    </div>
  )
}

export default CartPrice
