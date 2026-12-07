'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';

function ExitContent() {
  const [plate, setPlate] = useState('');

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#FBF8F3',
      padding: '32px 48px',
      fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif',
      color: '#261517'
    }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '28px'
        }}>
          <div>
            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: 'bold', color: '#722F37', marginTop: '6px' }}>
              Exit Garage &amp; Vacate Slot
            </h1>
          </div>

          <Link
            href="/"
            style={{
              padding: '8px 16px',
              borderRadius: '10px',
              border: '1px solid #B7A89A',
              backgroundColor: '#FFFFFF',
              color: '#722F37',
              fontSize: '13px',
              fontWeight: 'bold'
            }}
          >
            ← Home
          </Link>
        </div>

        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          border: '1.5px solid #E8DCC6',
          padding: '36px',
          boxShadow: '0 12px 36px rgba(114, 47, 55, 0.05)'
        }}>
          <p style={{ fontSize: '14px', color: '#8E7E76', marginBottom: '24px' }}>
            Enter your vehicle license plate to check out.
          </p>

          <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#722F37', marginBottom: '8px' }}>
                Enter License Plate to Check Out
              </label>
              <input
                type="text"
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                placeholder="e.g. LEA-1234"
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: '12px',
                  border: '1.5px solid #B7A89A',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  backgroundColor: '#FAF7F2',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <button
              type="button"
              style={{
                backgroundColor: '#722F37',
                color: '#FFFFFF',
                padding: '16px 32px',
                borderRadius: '12px',
                border: 'none',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'default',
                marginTop: '12px'
              }}
            >
              Confirm Exit &amp; Free Slot 🚗 💨
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function ExitPage() {
  return (
    <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading Exit Checkout...</div>}>
      <ExitContent />
    </Suspense>
  );
}
