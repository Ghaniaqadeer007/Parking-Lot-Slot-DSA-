'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Stepper from '../../components/Stepper';
import ColorPicker from '../../components/ColorPicker';

export default function CarDetailsPage() {
  const router = useRouter();

  const [plate, setPlate] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [color, setColor] = useState('#722F37');

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#FBF8F3',
      padding: '32px 48px',
      fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif',
      color: '#261517'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Stepper currentStep={1} onBack={() => router.push('/')} />

        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          border: '1.5px solid #E8DCC6',
          padding: '36px',
          boxShadow: '0 12px 36px rgba(114, 47, 55, 0.05)'
        }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{
              backgroundColor: '#E8DCC6',
              color: '#722F37',
              fontSize: '11px',
              fontWeight: 'bold',
              padding: '4px 12px',
              borderRadius: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Step 1 of 4 • Driver &amp; Vehicle Registration
            </span>
            <h1 style={{
              fontFamily: 'Georgia, serif',
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#722F37',
              marginTop: '10px'
            }}>
              Enter Your Vehicle Details
            </h1>
            <p style={{ fontSize: '14px', color: '#8E7E76', marginTop: '4px' }}>
              Enter your vehicle plate, owner details, and colour.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 'bold',
                color: '#722F37',
                marginBottom: '8px'
              }}>
                License Plate Number <span style={{ color: '#D32F2F' }}>*</span>
              </label>
              <input
                type="text"
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                placeholder="e.g. LEA-1234"
                maxLength={8}
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: '12px',
                  border: '1.5px solid #B7A89A',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  outline: 'none',
                  backgroundColor: '#FAF7F2',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  color: '#722F37',
                  marginBottom: '8px'
                }}>
                  Driver / Owner Name <span style={{ color: '#D32F2F' }}>*</span>
                </label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="e.g. Ayan Mazhar"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    border: '1.5px solid #B7A89A',
                    fontSize: '15px',
                    outline: 'none',
                    backgroundColor: '#FAF7F2',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  color: '#722F37',
                  marginBottom: '8px'
                }}>
                  Phone Number <span style={{ fontSize: '11px', color: '#8E7E76' }}>(Optional)</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300-1234567"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    border: '1.5px solid #B7A89A',
                    fontSize: '15px',
                    outline: 'none',
                    backgroundColor: '#FAF7F2',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>

            <div>
              <ColorPicker value={color} onChange={setColor} />
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '20px',
              borderTop: '1px solid #E8DCC6'
            }}>
              <button
                type="button"
                onClick={() => router.push('/')}
                style={{
                  backgroundColor: 'transparent',
                  color: '#722F37',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                ← Cancel &amp; Back
              </button>

              <button
                type="button"
                onClick={() => router.push('/slots')}
                style={{
                  backgroundColor: '#722F37',
                  color: '#FFFFFF',
                  padding: '14px 32px',
                  borderRadius: '12px',
                  border: 'none',
                  fontSize: '15px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(114, 47, 55, 0.25)'
                }}
              >
                Proceed to Slot Selection →
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
