import React, { useEffect } from "react";

const RazorpayPayment = () => {
  useEffect(() => {
    const loadRazorpayScript = () => {
      return new Promise((resolve) => {
        if (window.Razorpay) {
          resolve(true);
          return;
        }

        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
          console.log("Razorpay script loaded");
          resolve(true);
        };
        script.onerror = () => {
          console.error("Razorpay script failed to load");
          resolve(false);
        };
        document.body.appendChild(script);
      });
    };

    loadRazorpayScript();
  }, []);
  const initiatePayment = async ({
    amount,
    currency = "INR",
    planTitle,
    customerName,
    customerEmail,
    customerPhone,
    createOrder,
    verifyPayment,
    onSuccess,
    onFailure,
    image = `${window.location.origin}/images/InfinityNetLogo.png`
  }) => {
    try {
      if (!window.Razorpay) {
        throw new Error("Razorpay payment gateway is not available");
      }

      if (!import.meta.env.VITE_RAZORPAY_KEY) {
        throw new Error("Razorpay key is not configured");
      }

      //Create order data
      const orderData = {
        amount: amount.toString().replace(/\D/g, ""),
        currency,
        receipt: `order_${Date.now()}`,
        notes: {
          plan: planTitle,
          customerName,
          customerEmail
        }
      };

      //Create order on backend
      const orderResponse = await createOrder(orderData);
      const order = orderResponse.data;
      //Razorpay options
      // Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        name: "InfinityNet",
        description: planTitle,
        image,
        image_width: 120,
        image_height: 40,
        order_id: order.id,
        handler: async function (response) {
          try {
            const verificationResponse = await verifyPayment({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature
            });

            if (verificationResponse.data.success) {
              onSuccess(verificationResponse.data);
            } else {
              onFailure(
                verificationResponse.data.message ||
                  "Payment verification failed"
              );
            }
          } catch (error) {
            onFailure(error.message || "Error verifying payment");
          }
        },
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone
        },
        theme: {
          color: "#3399cc"
        },
        config: {
          display: {
            preferences: {
              hide_default_notes: true
            }
          }
        },
        modal: {
          ondismiss: function () {
            console.log("Payment modal closed");
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        onFailure(response.error.description || "Payment failed");
      });
      rzp.open();
    } catch (error) {
      onFailure(error.message || "Payment initialization failed");
    }
  };
  return { initiatePayment };
};

export default RazorpayPayment;
