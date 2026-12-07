'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Stepper from '../../components/Stepper';
import LotMap2D from '../../components/LotMap2D';

const EMPTY_BOOKINGS = Array(101).fill(null);

export default function SlotsPage() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState('2D');

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#FBF8F3',
      padding: '32px 48px',
      fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif',
      color: '#261517'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <Stepper currentStep={2} onBack={() => router.push('/car-details')} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '20px',
          marginBottom: '24px'
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            border: '1.5px solid #E8DCC6',
            padding: '20px',
            boxShadow: '0 4px 16px rgba(114, 47, 55, 0.04)'
          }}>
            <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#8E7E76', marginBottom: '8px' }}>
              STEP 2: CHOOSE PARKING SLOT
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '12px',
                  border: '2px solid #722F37',
                  backgroundColor: '#FFF5DD',
                  color: '#722F37',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  textAlign: 'left',
                  cursor: 'default'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>⚡ Closest Slot (Auto)</span>
                </div>
                <div style={{ fontSize: '11px', color: '#B07329', marginTop: '2px', fontWeight: 'normal' }}>
                  Slot #—
                </div>
              </button>

              <button
                type="button"
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid #E8DCC6',
                  backgroundColor: '#FAF7F2',
                  color: '#722F37',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  textAlign: 'left',
                  cursor: 'default'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>🎯 Choose My Own Slot</span>
                </div>
                <div style={{ fontSize: '11px', color: '#8E7E76', marginTop: '2px', fontWeight: 'normal' }}>
                  Static map preview
                </div>
              </button>
            </div>
          </div>

          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            border: '1.5px solid #E8DCC6',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 4px 16px rgba(114, 47, 55, 0.04)'
          }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#8E7E76' }}>GARAGE STATUS</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#337046', marginTop: '2px' }}>
                100 / 100 Free
              </div>
              <div style={{ fontSize: '11px', color: '#8E7E76', marginTop: '2px' }}>
                Static frontend preview
              </div>
            </div>
          </div>
        </div>

        <LotMap2D
          slotBookings={EMPTY_BOOKINGS}
          activeHolds={[]}
          recommendedSlot={null}
          selectedSlot={null}
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
        />

        <div style={{
          marginTop: '24px',
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          border: '1.5px solid #E8DCC6',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 8px 24px rgba(114, 47, 55, 0.06)'
        }}>
          <div style={{ fontSize: '13px', color: '#8E7E76' }}>
            Static slot layout preview
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              type="button"
              onClick={() => router.push('/car-details')}
              style={{
                backgroundColor: 'transparent',
                color: '#722F37',
                border: '1px solid #B7A89A',
                padding: '12px 20px',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              ← Back to Details
            </button>

            <button
              type="button"
              onClick={() => router.push('/confirm')}
              style={{
                backgroundColor: '#722F37',
                color: '#FFFFFF',
                padding: '12px 30px',
                borderRadius: '10px',
                border: 'none',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 6px 16px rgba(114, 47, 55, 0.25)'
              }}
            >
              Confirm and Review →
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
