import { useState } from "react";
import { X, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { toast } from "sonner";
import type { Product } from "./Products";

interface CartItem extends Product {
  quantity: number;
}

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [advancePercentage, setAdvancePercentage] = useState("80");

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax;

  const advanceAmount =
    paymentMethod === "advance"
      ? (total * parseInt(advancePercentage)) / 100
      : 0;
  const balanceAmount = paymentMethod === "advance" ? total - advanceAmount : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    let message = "Order placed successfully!";
    if (paymentMethod === "upi") {
      message = "Redirecting to UPI payment...";
    } else if (paymentMethod === "cod") {
      message = "Order confirmed! Pay on delivery.";
    } else if (paymentMethod === "advance") {
      message = `₹${advanceAmount.toLocaleString()} advance payment required. Balance: ₹${balanceAmount.toLocaleString()}`;
    }

    toast.success(message);
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
          <h2 className="text-2xl">Complete Your Purchase</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Order Form */}
              <div>
                <h3 className="text-lg mb-4">Customer Information</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="address">Delivery Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      required
                    />
                  </div>

                  <Separator className="my-6" />

                  <div>
                    <Label className="mb-3 block">Payment Method</Label>
                    <RadioGroup
                      value={paymentMethod}
                      onValueChange={setPaymentMethod}
                    >
                      <Card className="mb-2">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="upi" id="upi" />
                            <Label
                              htmlFor="upi"
                              className="flex-1 cursor-pointer"
                            >
                              PhonePe UPI
                              <p className="text-sm text-gray-500">
                                Pay securely using UPI
                              </p>
                            </Label>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="mb-2">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="cod" id="cod" />
                            <Label
                              htmlFor="cod"
                              className="flex-1 cursor-pointer"
                            >
                              Cash on Delivery
                              <p className="text-sm text-gray-500">
                                Pay when you receive your order
                              </p>
                            </Label>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="advance" id="advance" />
                            <Label
                              htmlFor="advance"
                              className="flex-1 cursor-pointer"
                            >
                              Advance Payment for COD
                              <p className="text-sm text-gray-500">
                                Pay advance now, balance on delivery
                              </p>
                            </Label>
                          </div>
                          {paymentMethod === "advance" && (
                            <div className="mt-3 pl-6 space-y-2">
                              <div className="flex items-center space-x-2">
                                <input
                                  type="radio"
                                  id="advance-80"
                                  name="advance"
                                  value="80"
                                  checked={advancePercentage === "80"}
                                  onChange={(e) =>
                                    setAdvancePercentage(e.target.value)
                                  }
                                  className="cursor-pointer"
                                />
                                <Label
                                  htmlFor="advance-80"
                                  className="cursor-pointer"
                                >
                                  80% Advance (₹
                                  {((total * 80) / 100).toLocaleString()})
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input
                                  type="radio"
                                  id="advance-50"
                                  name="advance"
                                  value="50"
                                  checked={advancePercentage === "50"}
                                  onChange={(e) =>
                                    setAdvancePercentage(e.target.value)
                                  }
                                  className="cursor-pointer"
                                />
                                <Label
                                  htmlFor="advance-50"
                                  className="cursor-pointer"
                                >
                                  50% Advance (₹
                                  {((total * 50) / 100).toLocaleString()})
                                </Label>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </RadioGroup>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Proceed to Payment
                  </Button>
                </form>
              </div>

              {/* Order Summary */}
              <div>
                <h3 className="text-lg mb-4">Order Summary</h3>
                <Card>
                  <CardContent className="p-6 space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between">
                        <div>
                          <p>{item.name}</p>
                          <p className="text-sm text-gray-500">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p>₹{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    ))}

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>GST (18%)</span>
                        <span>₹{tax.toLocaleString()}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span>Total</span>
                        <span className="text-xl text-blue-600">
                          ₹{total.toLocaleString()}
                        </span>
                      </div>

                      {paymentMethod === "advance" && (
                        <>
                          <Separator />
                          <div className="flex justify-between text-sm">
                            <span>Advance Payment ({advancePercentage}%)</span>
                            <span className="text-green-600">
                              ₹{advanceAmount.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Balance on Delivery</span>
                            <span className="text-orange-600">
                              ₹{balanceAmount.toLocaleString()}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
