'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import with SSR disabled for Three.js 3D Car and WebGL2 GridScan
const Car3DViewer = dynamic(() => import('../components/Car3DViewer'), { ssr: false });
const GridScanLotMap = dynamic(() => import('../components/GridScanLotMap'), { ssr: false });

const CAR_COLORS = ['#c8102e', '#232a35', '#3d7a4a', '#8b93a1', '#e7cf78', '#f6f4ef'];
const PLATE_PATTERN = /^[A-Z]{2,3}-[0-9]{3,4}$/; // e.g. LEA-1234 or LE-123

function renderCoverCarSvg(c) {
  return (
    <svg viewBox="0 0 44 22" style={{ width: '100%', height: '100%', display: 'block' }}>
      <rect x="1" y="2" width="42" height="18" rx="6.5" fill={c} stroke="rgba(20,23,28,.28)" strokeWidth=".7" />
      <rect x="11" y="4.5" width="18" height="13" rx="3.5" fill="#14171C" opacity=".9" />
      <path d="M29 5.2 35.5 8v6L29 16.8z" fill="#cfd9e6" />
      <path d="M12 5.2 7.5 8v6L12 16.8z" fill="#cfd9e6" opacity=".85" />
      <rect x="39.5" y="3.4" width="3.6" height="3.6" rx="1.2" fill="#fff6c0" />
      <rect x="39.5" y="15" width="3.6" height="3.6" rx="1.2" fill="#fff6c0" />
      <rect x="1" y="3.4" width="2.6" height="3.6" rx="1" fill="#ff8a96" />
      <rect x="1" y="15" width="2.6" height="3.6" rx="1" fill="#ff8a96" />
    </svg>
  );
}

export default function ParkFlowApp() {
  const [currentPage, setCurrentPage] = useState('cover'); // 'cover' | 'details' | 'map'
  const [wipeClass, setWipeClass] = useState('wipe');
  
  // User car configuration
  const [color, setColor] = useState(CAR_COLORS[0]);
  const [plate, setPlate] = useState('');
  const [passengers, setPassengers] = useState('2');
  const [durationHours, setDurationHours] = useState('2');
  const [plateError, setPlateError] = useState('');
  const [carTurnIndex, setCarTurnIndex] = useState(0);

  const dispRef = useRef(null);
  const turbRef = useRef(null);
  const boostRef = useRef(0);

  // Smooth wave animation for the "ParkFlow" title on Page 1
  useEffect(() => {
    let frameId;
    const startTime = performance.now();

    function animateTitle(now) {
      const seconds = (now - startTime) / 1000;
      const wave = 3.2 + 1.6 * Math.sin(seconds * 1.4);
      boostRef.current *= 0.94;
      const strength = wave + boostRef.current;

      if (dispRef.current) {
        dispRef.current.setAttribute('scale', strength.toFixed(2));
      }
      if (turbRef.current) {
        const freqX = (0.01 + 0.004 * Math.sin(seconds * 0.9)).toFixed(4);
        const freqY = (0.045 + 0.01 * Math.cos(seconds * 0.7)).toFixed(4);
        turbRef.current.setAttribute('baseFrequency', `${freqX} ${freqY}`);
      }
      frameId = requestAnimationFrame(animateTitle);
    }

    frameId = requestAnimationFrame(animateTitle);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Switch between pages with a short curtain wipe
  function goToPage(pageName) {
    setWipeClass('wipe in');
    setTimeout(() => {
      setCurrentPage(pageName);
      setWipeClass('wipe out');
      window.scrollTo(0, 0);
    }, 560);
    setTimeout(() => setWipeClass('wipe'), 1200);
  }

  // Plate validation (2-3 letters, hyphen, 3-4 digits)
  const isPlateValid = PLATE_PATTERN.test(plate);

  function checkPlate(value) {
    if (!value) return 'Enter your plate number (e.g. LEA-1234).';
    if (!PLATE_PATTERN.test(value)) {
      return 'Use format: 2–3 letters, hyphen, 3–4 digits (e.g. LEA-1234 or LE-123).';
    }
    return '';
  }

  function onPlateChange(e) {
    const clean = e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
    setPlate(clean);
    setPlateError(checkPlate(clean));
  }

  function onSubmitCar(e) {
    e.preventDefault();
    const error = checkPlate(plate);
    setPlateError(error);
    if (!error) goToPage('map');
  }

  function handleNextCar() {
    const nextIdx = (carTurnIndex + 1) % CAR_COLORS.length;
    setCarTurnIndex(nextIdx);
    setPlate('');
    setPlateError('');
    setPassengers('2');
    setDurationHours('2');
    setColor(CAR_COLORS[nextIdx]);
    goToPage('details');
  }

  return (
    <>
      {/* SVG Liquid Filter for Cover Page Header */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="warp" x="-15%" y="-40%" width="130%" height="180%">
          <feTurbulence
            ref={turbRef}
            id="turb"
            type="fractalNoise"
            baseFrequency="0.010 0.045"
            numOctaves="2"
            seed="4"
            result="n"
          />
          <feDisplacementMap
            ref={dispRef}
            id="disp"
            in="SourceGraphic"
            in2="n"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {/* Shared Ambient Background */}
      <div className="bg">
        <div className="blob a" />
        <div className="blob b" />
      </div>

      {/* Top Brand Bar */}
      <div className="top">
        <div className="mark">
          <i>P</i>ParkFlow
        </div>
      </div>

      {/* ================= PAGE 1: GHANIA'S ORIGINAL COVER PAGE ================= */}
      <main className={`page cover ${currentPage === 'cover' ? 'on' : ''}`}>
        <div className="hero">
          <h1
            className="brand"
            aria-label="ParkFlow"
            onMouseEnter={() => {
              boostRef.current = 55;
            }}
            onClick={() => {
              boostRef.current = 80;
            }}
            style={{ cursor: 'pointer' }}
          >
            {'ParkFlow'.split('').map((ch, i) => (
              <span
                key={i}
                className={i >= 4 ? 'flow' : ''}
                style={{
                  animationDelay: `${0.35 + i * 0.09}s, ${1.5 + i * 0.18}s`,
                }}
              >
                {ch}
              </span>
            ))}
          </h1>

          <p className="sub">Parking Lot Slot Allocator</p>
          <div className="rule" />
          <p className="line">
            Skip the circling. <em>Your spot is already waiting</em>, and we&apos;ll show you the way there.
          </p>

          <div className="cta">
            <button className="btn" onClick={() => goToPage('details')}>
              Enter car details
              <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>

        {/* Road Strip with Driving Car */}
        <div className="strip" aria-hidden="true">
          <div className="bays">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <i key={num} className={num === 5 ? 'mine' : ''}>
                <b>{String(num).padStart(2, '0')}</b>
              </i>
            ))}
          </div>
          <div className="road" />
          <div className="car" style={{ '--stop': 'calc(50vw - 48px)' }}>
            {renderCoverCarSvg('#FFFFFF')}
          </div>
        </div>
      </main>

      {/* ================= PAGE 2: UPDATED CAR DETAILS (WITH 3D VIEWER) ================= */}
      <section
        className={`page ${currentPage === 'details' ? 'on' : ''}`}
        style={{ paddingTop: 90, paddingBottom: 60 }}
      >
        <main style={{ maxWidth: 1040, margin: '0 auto', padding: '0 16px' }}>
          <div className="card split" style={{ overflow: 'hidden', borderRadius: 26, boxShadow: '0 18px 50px rgba(31,36,48,.14)' }}>
            {/* Form Column */}
            <div className="pad">
              <div className="steps">
                <span>Step 2 of 3</span>
                <i className="on" />
                <i className="on" />
                <i />
              </div>
              <h3 style={{ fontFamily: 'var(--serif)', fontWeight: 900, fontSize: 30, margin: '10px 0 4px' }}>
                Your car
              </h3>
              <p className="sub" style={{ fontSize: 15, margin: '0 0 16px', color: 'var(--mu)' }}>
                Tell us about your visit. Next you will pick a slot.
              </p>

              <form onSubmit={onSubmitCar} noValidate>
                {/* Plate number */}
                <label className="f" htmlFor="vn">
                  Plate number *
                </label>
                <input
                  id="vn"
                  type="text"
                  placeholder="e.g. LEA-1234 or LE-123"
                  style={{
                    textTransform: 'uppercase',
                    borderColor: plateError ? 'var(--er)' : undefined,
                  }}
                  maxLength={8}
                  pattern="[A-Z]{2,3}-[0-9]{3,4}"
                  aria-invalid={Boolean(plateError)}
                  value={plate}
                  onChange={onPlateChange}
                  onBlur={() => setPlateError(checkPlate(plate))}
                  autoComplete="off"
                />
                <small style={{ display: 'block', marginTop: 6, fontSize: 12, color: 'var(--mu)' }}>
                  Format: 2–3 letters, hyphen, 3–4 digits (e.g. LEA-1234, LE-123)
                </small>

                {/* Passengers & Parking Duration */}
                <div className="row" style={{ marginTop: 14 }}>
                  <div>
                    <label className="f" htmlFor="ps">
                      Passengers
                    </label>
                    <select
                      id="ps"
                      value={passengers}
                      onChange={(e) => setPassengers(e.target.value)}
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5+">5+</option>
                    </select>
                  </div>
                  <div>
                    <label className="f" htmlFor="dur">
                      Parking duration
                    </label>
                    <select
                      id="dur"
                      value={durationHours}
                      onChange={(e) => setDurationHours(e.target.value)}
                    >
                      <option value="1">1 hour</option>
                      <option value="2">2 hours</option>
                      <option value="3">3 hours</option>
                      <option value="4">4 hours</option>
                      <option value="6">6 hours</option>
                      <option value="8">8 hours</option>
                    </select>
                  </div>
                </div>

                {/* Car Colour Swatches + Custom Picker */}
                <label className="f" style={{ marginTop: 14 }}>
                  Car colour
                </label>
                <div className="sw">
                  {CAR_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      style={{ background: c }}
                      className={color.toLowerCase() === c.toLowerCase() ? 'on' : ''}
                      aria-label={`Car colour ${c}`}
                      onClick={() => setColor(c)}
                    />
                  ))}
                  <input
                    type="color"
                    id="vc"
                    value={color}
                    aria-label="Pick any colour"
                    onChange={(e) => setColor(e.target.value)}
                  />
                  <small>or pick any colour</small>
                </div>

                {/* Error message */}
                <div className="err" style={{ minHeight: 22, marginTop: 10, color: 'var(--er)', fontWeight: 600 }}>
                  {plateError}
                </div>

                {/* Actions */}
                <div className="acts">
                  <button
                    type="button"
                    className="btn o"
                    onClick={() => goToPage('cover')}
                  >
                    Back
                  </button>
                  <button type="submit" className="btn" disabled={!isPlateValid}>
                    Choose my slot &rarr;
                  </button>
                </div>
              </form>
            </div>

            {/* 3D Car Preview Column */}
            <div className="pv">
              <div className="slot-preview">
                <Car3DViewer color={color} />
              </div>
              <div className="plate" id="pvp">
                {plate.trim().toUpperCase() || 'PLATE'}
              </div>
            </div>
          </div>
        </main>
      </section>

      {/* ================= PAGE 3: PARKING MAP & GUIDANCE ================= */}
      {currentPage === 'map' && (
        <GridScanLotMap
          userCar={{
            plate: plate.trim().toUpperCase() || 'LEA-1234',
            color,
            passengers,
            durationHours: Number(durationHours) || 2,
          }}
          onBack={() => goToPage('details')}
          onNextCar={handleNextCar}
        />
      )}

      {/* Wipe Screen Transition */}
      <div className={wipeClass} />
    </>
  );
}
