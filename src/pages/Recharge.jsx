// src/pages/Recharges.jsx
import React, { useState } from 'react';
import api from '../api/axios';

const Recharges = () => {
  const [memberId, setMemberId] = useState('');
  const [amount, setAmount] = useState('');

  const handleRecharge = async () => {
    const res = await api.post('/recharges', {
      memberId,
      amount: parseFloat(amount),
      dateTime: new Date()
    });
    alert('Recharge successful');
  };

  return (
    <div>
      <h2>Recharge Member</h2>
      <input placeholder="Member ID" value={memberId} onChange={e => setMemberId(e.target.value)} />
      <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
      <button onClick={handleRecharge}>Recharge</button>
    </div>
  );
};

export default Recharges;
