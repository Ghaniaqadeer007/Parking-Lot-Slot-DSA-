'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Stepper from '../../components/Stepper';

function TicketContent() {
  const searchParams = useSearchParams();
  const plate = (searchParams.get('plate') || 'LEA-1234').toUpperCase();
  const slotNumber = searchParams.get('slot') || '1';

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#FBF8F3',
      padding: '32px 48px',
      fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif',
      color: '#261517'
    }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <Stepper currentStep={4} />

        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          border: '2px solid #E8DCC6',
          boxShadow: '0 16px 48px rgba(114, 47, 55, 0.08)',
          overflow: 'hidden'
        }}>
          <div style={{
            backgroundColor: '#722F37',
            color: '#FFFFFF',
            padding: '24px 32px',
            textAlign: 'center'
          }}>
            <div style={{
              display: 'inline-block',
              backgroundColor: '#E8DCC6',
              color: '#722F37',
              fontSize: '11px',
              fontWeight: 'bold',
              padding: '3px 12px',
              borderRadius: '12px',
              marginBottom: '8px'
            }}>
              OFFICIAL PARKING PERMIT
            </div>
            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '24px', fontWeight: 'bold' }}>
              ParkFlow Parking Ticket
            </h1>
          </div>

          <div style={{ padding: '32px' }}>
            <div style={{
              backgroundColor: '#FFF5DD',
              border: '2px dashed #F9D98B',
              borderRadius: '16px',
              padding: '20px',
              textAlign: 'center',
              marginBottom: '28px'
            }}>
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#8F5E05', letterSpacing: '0.05em' }}>
                PARKING BAY
              </div>
              <div style={{
                fontSize: '48px',
                fontWeight: '900',
                color: '#722F37',
                fontFamily: 'Georgia, serif',
                margin: '6px 0'
              }}>
                SLOT #{slotNumber}
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              fontSize: '13px',
              marginBottom: '28px'
            }}>
              <div style={{ backgroundColor: '#FAF7F2', padding: '12px 16px', borderRadius: '12px', border: '1px solid #E8DCC6' }}>
                <span style={{ fontSize: '11px', color: '#8E7E76', display: 'block' }}>LICENSE PLATE</span>
                <strong style={{ fontSize: '16px', color: '#722F37', letterSpacing: '0.05em' }}>{plate}</strong>
              </div>
              <div style={{ backgroundColor: '#FAF7F2', padding: '12px 16px', borderRadius: '12px', border: '1px solid #E8DCC6' }}>
                <span style={{ fontSize: '11px', color: '#8E7E76', display: 'block' }}>DRIVER NAME</span>
                <strong style={{ fontSize: '15px' }}>Driver</strong>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <Link
                href="/"
                style={{
                  color: '#722F37',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  textDecoration: 'underline'
                }}
              >
                Done • Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function TicketPage() {
  return (
    <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading Parking Pass...</div>}>
      <TicketContent />
    </Suspense>
  );
}
