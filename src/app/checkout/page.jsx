
'use client'
import { useRouter } from 'next/navigation'
import { useAppContext } from '@/context/AppContext'
import Link from 'next/link'
import {
  FiArrowLeft,
  FiArrowRight,
  FiMapPin,
  FiUser,
  FiPhone,
  FiMail,
  FiShield,
  FiTruck,
  FiCreditCard,
  FiShoppingBag
} from 'react-icons/fi'
import { FaIndianRupeeSign } from 'react-icons/fa6'

const CheckoutPage = () => {
  const router = useRouter()
  const { cartItems } = useAppContext()

  const subtotal = Array.isArray(cartItems)
    ? cartItems.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 0),
        0
      )
    : 0

  const shipping = subtotal >= 2999 || subtotal === 0 ? 0 : 99
  const total = subtotal + shipping

  if (!Array.isArray(cartItems)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F8F6]">
        <p className="animate-pulse text-sm font-semibold text-gray-500">
          LOADING CHECKOUT...
        </p>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F8F6] px-5 text-center">
        <FiShoppingBag size={45} className="text-gray-400" />
        <h1 className="mt-5 text-2xl font-black text-gray-900">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Add some products before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 rounded-lg bg-black px-7 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
        >
          Explore Products
        </Link>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#F8F8F6] px-5 pb-20 pt-28 text-black md:px-12 md:pt-32">

      <div className="mx-auto max-w-7xl">

        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-600"
        >
          <FiArrowLeft size={16} />
          Back to Cart
        </Link>

        <div className="mt-8">
          <span className="text-[11px] font-bold uppercase tracking-[4px] text-orange-600">
            ProFuel Checkout
          </span>

          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            COMPLETE YOUR
            <span className="text-orange-600"> ORDER.</span>
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            You're just one step away from reaching your fitness goals.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">

          {/* Customer Details */}

          <div className="space-y-6 lg:col-span-2">

            {/* Contact Information */}

            <section className="rounded-xl border border-gray-200 bg-white p-5 md:p-7">

              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <FiUser size={19} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Contact Information
                  </h2>
                  <p className="text-xs text-gray-400">
                    Enter your contact details
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Full Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-500"
                    />
                  </div>
                </div>

              </div>
            </section>

            {/* Delivery Address */}

            <section className="rounded-xl border border-gray-200 bg-white p-5 md:p-7">

              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <FiMapPin size={19} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Delivery Address
                  </h2>
                  <p className="text-xs text-gray-400">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    House / Flat / Building
                  </label>
                  <input
                    type="text"
                    placeholder="House number, building name"
                    className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Street / Area
                  </label>
                  <input
                    type="text"
                    placeholder="Street name, area"
                    className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    State
                  </label>
                  <input
                    type="text"
                    placeholder="State"
                    className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="6-digit PIN code"
                    className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Nearby landmark"
                    className="w-full rounded-lg border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  />
                </div>

              </div>
            </section>

          </div>

          {/* Order Summary */}

          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">

              <h2 className="text-lg font-bold text-gray-900">
                Your Order
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                {cartItems.length} items in your cart
              </p>

              <div className="mt-6 max-h-80 space-y-4 overflow-y-auto">

                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex items-start justify-between gap-3 border-b border-gray-100 pb-4"
                  >
                    <div className="min-w-0">
                      <h3 className="line-clamp-2 text-sm font-bold text-gray-800">
                        {item.name || item.title || 'Product'}
                      </h3>

                      <p className="mt-1 text-xs text-gray-400">
                        Size: {item.size || 'Standard'} × {item.quantity}
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-bold text-gray-900">
                      ₹{(Number(item.price || 0) * Number(item.quantity || 0)).toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}

              </div>

              <div className="mt-5 space-y-4 border-b border-gray-100 pb-5">

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2 text-gray-500">
                    <FiTruck size={15} />
                    Shipping
                  </span>
                  <span className="font-semibold text-green-600">
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>

              </div>

              <div className="flex items-center justify-between pt-5">
                <span className="text-sm font-bold">Total Amount</span>

                <span className="flex items-center text-2xl font-black">
                  <FaIndianRupeeSign size={17} />
                  {total.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  alert('Proceeding to payment...')
                }}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-black py-4 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Continue to Payment
                <FiArrowRight size={17} />
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-gray-400">
                <FiShield size={14} />
                Secure Checkout
              </div>

              <p className="mt-4 text-center text-[10px] leading-relaxed text-gray-400">
                Your personal information is protected and used only to process your order.
              </p>

            </div>
          </div>

        </div>
      </div>
    </main>
  )
}

export default CheckoutPage
