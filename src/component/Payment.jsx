import React from 'react';
import { toast } from "react-toastify";

const Payment = () => {
    const handlePayment = async () => {
        try {
            // 1. Backend se Order ID mangwana
            const response = await fetch('http://localhost:5000/payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: 500 }) 
            });

            if (!response.ok) {
                throw new Error("Order creation failed on server");
            }

            const order = await response.json();

            // 2. Razorpay Checkout Options
            const options = {
                key: "rzp_test_SiWTAMf46LEwiR", 
                amount: order.amount,
                currency: order.currency,
                name: "Balram Kumar",
                description: "Test Transaction",
                order_id: order.id,
                handler: async function (response) {
                    try {
                        // Payment successful hone ke baad backend par verify karna
                        const verifyRes = await fetch('http://localhost:5000/verify-payment', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            })
                        });

                        const verifyData = await verifyRes.json();

                        if (verifyData.success) {
                            toast.success("Payment Verified & Successful!")
                            window.location.href = "/ai"; 
                        } else {
                            toast.error("Payment verification failed!")
                        }
                    } catch (verifyErr) {
                        console.error("Verification Error:", verifyErr);
                        toast.error("Something went wrong during verification.")
                    }
                },
                prefill: {
                    name: "User Name",
                    email: "user@example.com",
                    contact: "9999999999",
                },
                theme: { color: "#3399cc" },
                modal: {
                    ondismiss: function() {
                        console.log("Checkout modal closed by user");
                    }
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

        } catch (error) {
            console.error("Payment Error:", error);
            alert("Could not initialize payment. Please try again later.");
        }
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Online Payment Page</h2>
            <p>Amount: ₹500</p>
            <button 
                onClick={handlePayment}
                style={{ 
                    padding: '10px 20px', 
                    backgroundColor: 'blue', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '5px', 
                    cursor: 'pointer' 
                }}
            >
                Pay Now
            </button>
            <p className='text-center text-2xl m-2 p-2 font-bold'>Payment With Use AI</p>
        </div>
    );
};

export default Payment;