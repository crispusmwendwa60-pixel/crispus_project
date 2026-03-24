import React, { useState } from 'react';
import axios from 'axios';

const Withdraw = () => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleWithdraw = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: 'info', text: 'Initializing Secure M-Pesa Connection...' });

        // --- DEBUG: Phone Number "254"
        let formattedPhone = phoneNumber.trim();
        if (formattedPhone.startsWith('0')) {
            formattedPhone = '254' + formattedPhone.substring(1);
        } else if (formattedPhone.startsWith('+')) {
            formattedPhone = formattedPhone.substring(1);
        }
        // Error handling

        try {
            const response = await axios.post('https://malombeswala.alwaysdata.net/api/#', {
                phone: formattedPhone, // Sending the formatted number
                amount: amount
            });

            // Daraja returns ResponseCode "0" for successful STK initiation
            if (response.data.ResponseCode === "0") {
                setMessage({ 
                    type: 'success', 
                    text: ' Please enter your M-Pesa PIN on your phone.' 
                });
            } else {
                setMessage({ 
                    type: 'danger', 
                    text: response.data.CustomerMessage || 'Request failed. Please check the number and try again.' 
                });
            }
        } catch (error) {
            console.error("M-Pesa Error:", error);
            setMessage({ 
                type: 'danger', 
                text: 'Connection failed. Check your internet or backend status.' 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '85vh' }}>
            <div className="border p-5 w-100 mx-auto" style={{ maxWidth: '450px' }}>
                <div className="text-center mb-4">
                    <img 
                        src="/logo2.png" 
                        alt="HustleLink" 
                        style={{ width: '80px', borderRadius: '80%', border: '2px solid #00f2fe' }} 
                        className="mb-3"
                    />
                    <h2 className="fw-bold text-primary mb-0">WITHDRAW</h2>
                    <p className="text-white-50 small">Use safaricom M-pesa</p>
                </div>

                {message.text && (
                    <div className={`alert alert-${message.type} py-2 small animate__animated animate__fadeIn`} role="alert">
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleWithdraw}>
                    <div className="mb-3 text-start">
                        <label className="text-info small fw-bold mb-1">M-PESA NUMBER</label>
                        <input 
                            type="text" 
                            className="form-control hustle-input" 
                            placeholder="e.g., 0712345678" 
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            required 
                        />
                    </div>

                    <div className="mb-4 text-start">
                        <label className="text-info small fw-bold mb-1">AMOUNT (KES)</label>
                        <input 
                            type="number" 
                            className="form-control hustle-input" 
                            placeholder="Min: KES 100 " 
                            value={amount}
                            min="100"
                            onChange={(e) => setAmount(e.target.value)}
                            required 
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="btn btn-primary w-100 fw-bold py-2 shadow-sm"
                        disabled={loading}
                    >
                        {loading ? (
                            <span><span className="spinner-border spinner-border-sm me-2"></span>PROCESSING...</span>
                        ) : ' WITHDRAWAL'}
                    </button>
                </form>

                <div className="mt-4 pt-3 border-top border-secondary opacity-100">
                    <p className="text-success-50" style={{ fontSize: '10px' }}>
                        Powered by CrispByte Technologies
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Withdraw;