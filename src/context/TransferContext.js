// src/context/TransferContext.js
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
let Storage;
try {
  Storage = require('@react-native-async-storage/async-storage').default;
} catch (e) {
  Storage = { getItem: async () => null, setItem: async () => {}, removeItem: async () => {} };
}

export const TransferContext = createContext({});

const emptyData = { balance: 0, transactions: [] };

export default function TransferProvider({ children }) {
  const { user } = useContext(AuthContext);
  const storageKey = useMemo(() => (user?.email ? `mm:data:${user.email.toLowerCase()}` : null), [user]);

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!storageKey) return;
      const raw = await Storage.getItem(storageKey);
      const data = raw ? JSON.parse(raw) : emptyData;
      if (!cancelled) {
        setBalance(Number(data.balance) || 0);
        setTransactions(Array.isArray(data.transactions) ? data.transactions : []);
      }
    })();
    return () => { cancelled = true; };
  }, [storageKey]);

  useEffect(() => {
    (async () => {
      if (!storageKey) return;
      const payload = JSON.stringify({ balance, transactions });
      await Storage.setItem(storageKey, payload);
    })();
  }, [storageKey, balance, transactions]);

  // Existing helpers
  const addFunds = (amount) => {
    const n = Number(amount) || 0;
    if (n <= 0) return;
    setBalance(b => b + n);
    setTransactions(tx => [
      { id: String(Date.now()) + Math.random(), type: 'received', amount: n, counterparty: 'Top up', date: new Date().toISOString() },
      ...tx,
    ]);
  };

  const sendMoney = ({ amount, to }) => {
    const n = Number(amount) || 0;
    if (n <= 0) return;
    setBalance(b => Math.max(0, b - n));
    setTransactions(tx => [
      { id: String(Date.now()) + Math.random(), type: 'sent', amount: n, counterparty: to || '—', date: new Date().toISOString() },
      ...tx,
    ]);
  };

  const receiveMoney = ({ amount, from }) => {
    const n = Number(amount) || 0;
    if (n <= 0) return;
    setBalance(b => b + n);
    setTransactions(tx => [
      { id: String(Date.now()) + Math.random(), type: 'received', amount: n, counterparty: from || '—', date: new Date().toISOString() },
      ...tx,
    ]);
  };

  // Request money helper
  const requestMoney = ({ amount = 0, note = '' }) => {
    setTransactions(tx => [
      {
        id: String(Date.now()) + Math.random(),
        type: 'request',
        amount: Number(amount),
        counterparty: '—',
        note,
        date: new Date().toISOString(),
        status: 'pending',
      },
      ...tx,
    ]);
  };

  // ✅ Send to any user
  const sendToUser = async ({ amount, toEmail, note = '' }) => {
    const n = Number(amount);
    if (!toEmail) throw new Error('Recipient email required');
    if (n <= 0 || n > balance) throw new Error('Invalid amount');

    // Deduct from sender
    setBalance(b => b - n);
    setTransactions(tx => [
      {
        id: String(Date.now()) + Math.random(),
        type: 'sent',
        amount: n,
        counterparty: toEmail,
        note,
        date: new Date().toISOString(),
      },
      ...transactions,
    ]);

    // Load recipient
    const recipientKey = `mm_user:${toEmail.toLowerCase()}`;
    const raw = await Storage.getItem(recipientKey);
    if (!raw) throw new Error('Recipient not found');

    const recipientStorageKey = `mm:data:${toEmail.toLowerCase()}`;
    const walletRaw = await Storage.getItem(recipientStorageKey);
    const walletData = walletRaw ? JSON.parse(walletRaw) : { balance: 0, transactions: [] };

    // Update recipient wallet
    const updatedWallet = {
      balance: (walletData.balance || 0) + n,
      transactions: [
        {
          id: String(Date.now()) + Math.random(),
          type: 'received',
          amount: n,
          counterparty: user.email,
          note,
          date: new Date().toISOString(),
        },
        ...(walletData.transactions || []),
      ],
    };

    await Storage.setItem(recipientStorageKey, JSON.stringify(updatedWallet));
  };

  return (
    <TransferContext.Provider value={{
      balance,
      transactions,
      addFunds,
      sendMoney,
      receiveMoney,
      requestMoney,
      sendToUser, // ✅ now available
    }}>
      {children}
    </TransferContext.Provider>
  );
}
