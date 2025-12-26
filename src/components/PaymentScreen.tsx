import { useState } from 'react';
import { ChevronLeft, CreditCard, Smartphone, Building2, Tag, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface PaymentScreenProps {
  bookingData: any;
  onPaymentComplete: () => void;
  onBack: () => void;
}

export default function PaymentScreen({ bookingData, onPaymentComplete, onBack }: PaymentScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const baseAmount = bookingData?.lab?.price || 0;
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const finalAmount = baseAmount - discount;

  const coupons = [
    { code: 'HEALTH20', discount: 40, description: 'HealthScore Bonus - 20% off' },
    { code: 'FIRST100', discount: 100, description: 'First Booking Offer' },
    { code: 'FAMILY50', discount: 50, description: 'Family Package Discount' },
  ];

  const handleApplyCoupon = () => {
    const coupon = coupons.find((c) => c.code === couponCode.toUpperCase());
    if (coupon) {
      setAppliedCoupon(coupon);
    }
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        onPaymentComplete();
      }, 2000);
    }, 2000);
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2F80ED] to-[#00BFA6] flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 className="w-16 h-16 text-[#00BFA6]" />
          </motion.div>
          <h2 className="text-white text-2xl mb-2">Payment Successful!</h2>
          <p className="text-white/90 mb-6">Your booking has been confirmed</p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
            <p className="mb-2">Booking ID: #INV{Math.floor(Math.random() * 100000)}</p>
            <p className="text-sm">A confirmation has been sent to your phone</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F80ED] to-[#00BFA6] px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-white">Payment</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Booking Summary */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h2 className="text-gray-900 mb-4">Booking Summary</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Test</span>
              <span className="text-gray-900">{bookingData?.test?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Lab</span>
              <span className="text-gray-900">{bookingData?.lab?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Patient</span>
              <span className="text-gray-900">{bookingData?.patient?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date & Time</span>
              <span className="text-gray-900">
                {bookingData?.date instanceof Date 
                  ? bookingData.date.toLocaleDateString() 
                  : bookingData?.date || 'Not selected'}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-100 mt-4 pt-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Base Amount</span>
              <span className="text-gray-900">₹{baseAmount}</span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between text-[#00BFA6]">
                <span>Discount ({appliedCoupon.code})</span>
                <span>-₹{discount}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t">
              <span>Total Amount</span>
              <span className="text-2xl text-[#00BFA6]">₹{finalAmount}</span>
            </div>
          </div>
        </div>

        {/* Coupon Code */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h2 className="text-gray-900 mb-4 flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#2F80ED]" />
            Apply Coupon
          </h2>

          <div className="flex gap-2 mb-4">
            <Input
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              className="rounded-xl h-12 flex-1"
            />
            <Button
              onClick={handleApplyCoupon}
              variant="outline"
              className="rounded-xl px-6"
            >
              Apply
            </Button>
          </div>

          {appliedCoupon && (
            <div className="bg-[#00BFA6]/10 text-[#00BFA6] p-3 rounded-xl mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">{appliedCoupon.description}</span>
                <Badge className="bg-[#00BFA6]">-₹{appliedCoupon.discount}</Badge>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-sm text-gray-600 mb-2">Available Coupons:</p>
            {coupons.map((coupon) => (
              <button
                key={coupon.code}
                onClick={() => {
                  setCouponCode(coupon.code);
                  setAppliedCoupon(coupon);
                }}
                className="w-full border border-dashed border-[#2F80ED] rounded-xl p-3 text-left hover:bg-[#2F80ED]/5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[#2F80ED] mb-1">{coupon.code}</div>
                    <div className="text-sm text-gray-600">{coupon.description}</div>
                  </div>
                  <Badge variant="secondary">-₹{coupon.discount}</Badge>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h2 className="text-gray-900 mb-4">Payment Method</h2>

          <div className="space-y-3">
            <button
              onClick={() => setPaymentMethod('upi')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                paymentMethod === 'upi'
                  ? 'border-[#2F80ED] bg-[#2F80ED]/5'
                  : 'border-gray-200'
              }`}
            >
              <Smartphone className="w-6 h-6 text-[#2F80ED]" />
              <div className="flex-1 text-left">
                <div className="text-gray-900">UPI</div>
                <div className="text-sm text-gray-500">Google Pay, PhonePe, Paytm</div>
              </div>
              {paymentMethod === 'upi' && (
                <div className="w-5 h-5 bg-[#2F80ED] rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              )}
            </button>

            <button
              onClick={() => setPaymentMethod('card')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                paymentMethod === 'card'
                  ? 'border-[#2F80ED] bg-[#2F80ED]/5'
                  : 'border-gray-200'
              }`}
            >
              <CreditCard className="w-6 h-6 text-[#2F80ED]" />
              <div className="flex-1 text-left">
                <div className="text-gray-900">Debit/Credit Card</div>
                <div className="text-sm text-gray-500">Visa, Mastercard, Rupay</div>
              </div>
              {paymentMethod === 'card' && (
                <div className="w-5 h-5 bg-[#2F80ED] rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              )}
            </button>

            <button
              onClick={() => setPaymentMethod('netbanking')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                paymentMethod === 'netbanking'
                  ? 'border-[#2F80ED] bg-[#2F80ED]/5'
                  : 'border-gray-200'
              }`}
            >
              <Building2 className="w-6 h-6 text-[#2F80ED]" />
              <div className="flex-1 text-left">
                <div className="text-gray-900">Net Banking</div>
                <div className="text-sm text-gray-500">All major banks</div>
              </div>
              {paymentMethod === 'netbanking' && (
                <div className="w-5 h-5 bg-[#2F80ED] rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Security Info */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-4">
          <p className="text-sm text-gray-600">
            🔒 Your payment is secured with 256-bit encryption. Powered by Razorpay.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-[#2F80ED] hover:bg-[#2F80ED]/90 rounded-2xl h-14"
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              `Pay ₹${finalAmount}`
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}