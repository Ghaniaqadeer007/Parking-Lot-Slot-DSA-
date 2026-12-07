'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import LotMap2D from '../../components/LotMap2D';

const EMPTY_BOOKINGS = Array(101).fill(null);

function FindCarContent() {
  const [searchPlate, setSearchPlate] = useState('');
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
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '28px'
        }}>
          <div>
            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: 'bold', color: '#722F37', marginTop: '6px' }}>
              Find My Car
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
          borderRadius: '20px',
          border: '1.5px solid #E8DCC6',
          padding: '24px',
          marginBottom: '24px',
          boxShadow: '0 4px 16px rgba(114, 47, 55, 0.04)'
        }}>
          <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <input
              type="text"
              value={searchPlate}
              onChange={(e) => setSearchPlate(e.target.value.toUpperCase())}
              placeholder="Enter License Plate (e.g. LEA-1234)"
              style={{
                flex: 1,
                padding: '14px 18px',
                borderRadius: '12px',
                border: '1.5px solid #B7A89A',
                fontSize: '16px',
                fontWeight: 'bold',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                backgroundColor: '#FAF7F2'
              }}
            />

            <button
              type="button"
              style={{
                backgroundColor: '#722F37',
                color: '#FFFFFF',
                padding: '14px 28px',
                borderRadius: '12px',
                border: 'none',
                fontWeight: 'bold',
                fontSize: '15px',
                cursor: 'default'
              }}
            >
              Search Plate 🔍
            </button>
          </form>
        </div>

        <LotMap2D
          slotBookings={EMPTY_BOOKINGS}
          activeHolds={[]}
          highlightSlot={null}
          recommendedSlot={null}
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
        />
      </div>
    </main>
  );
}

export default function FindPage() {
  return (
    <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading Find Vehicle...</div>}>
      <FindCarContent />
    </Suspense>
  );
}
