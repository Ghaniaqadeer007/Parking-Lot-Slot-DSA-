'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function GarageFullPage() {
  const [name, setName] = useState('');
  const [plate, setPlate] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#FBF8F3',
      padding: '32px 48px',
      fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif',
      color: '#261517'
    }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <div>
            <span style={{
              backgroundColor: '#D32F2F',
              color: '#FFFFFF',
              fontSize: '11px',
              fontWeight: 'bold',
              padding: '4px 12px',
              borderRadius: '12px'
            }}>
              CAPACITY REACHED
            </span>
            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: 'bold', color: '#722F37', marginTop: '6px' }}>
              Garage Is Currently Full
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
            All parking bays are currently occupied. Please check back shortly.
          </p>

          <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#722F37', marginBottom: '6px' }}>
                Driver Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ghania Qadeer"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: '1.5px solid #B7A89A',
                  fontSize: '14px',
                  backgroundColor: '#FAF7F2',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#722F37', marginBottom: '6px' }}>
                License Plate Number
              </label>
              <input
                type="text"
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                placeholder="e.g. LEA-1234"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: '1.5px solid #B7A89A',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  backgroundColor: '#FAF7F2',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#722F37', marginBottom: '6px' }}>
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0300-1234567"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: '1.5px solid #B7A89A',
                  fontSize: '14px',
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
                padding: '14px 28px',
                borderRadius: '10px',
                border: 'none',
                fontSize: '15px',
                fontWeight: 'bold',
                cursor: 'default',
                marginTop: '12px'
              }}
            >
              Join Waiting List ⏳
            </button>
          </form>

          <div style={{
            marginTop: '24px',
            paddingTop: '20px',
            borderTop: '1px solid #E8DCC6',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center'
          }}>
            <Link
              href="/find"
              style={{
                fontSize: '13px',
                color: '#722F37',
                fontWeight: 'bold',
                textDecoration: 'underline'
              }}
            >
              Search Existing Parked Car →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
