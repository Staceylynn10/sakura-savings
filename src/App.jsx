
import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Flower2, Heart, Sprout, RotateCcw, Wallet, TrendingUp, CalendarDays, CheckCircle2 } from 'lucide-react';

const YEAR = 2027;
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const PESO = new Intl.NumberFormat('en-PH', {
  style: 'currency', currency: 'PHP', maximumFractionDigits: 0
});
const STORAGE_KEY = 'sakura-savings-2027-completed';

function getDays() {
  const days = [];
  let ordinal = 0;
  for (let month = 0; month < 12; month += 1) {
    const count = new Date(YEAR, month + 1, 0).getDate();
    for (let day = 1; day <= count; day += 1) {
      ordinal += 1;
      days.push({
        key: `${YEAR}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
        month,
        day,
        ordinal,
        amount: ordinal
      });
    }
  }
  return days;
}

const DAYS = getDays();
const MONTH_TOTALS = MONTHS.map((_, month) =>
  DAYS.filter((item) => item.month === month).reduce((sum, item) => sum + item.amount, 0)
);
const YEAR_TOTAL = DAYS.reduce((sum, item) => sum + item.amount, 0);

function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

export default function App() {
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [completed, setCompleted] = useState(readSaved);
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
  }, [completed]);

  const monthDays = useMemo(
    () => DAYS.filter((item) => item.month === selectedMonth),
    [selectedMonth]
  );
  const savedTotal = useMemo(
    () => DAYS.reduce((sum, item) => sum + (completed.has(item.key) ? item.amount : 0), 0),
    [completed]
  );
  const monthSaved = monthDays.reduce(
    (sum, item) => sum + (completed.has(item.key) ? item.amount : 0), 0
  );
  const percent = Math.round((savedTotal / YEAR_TOTAL) * 100);
  const monthPercent = Math.round((monthSaved / MONTH_TOTALS[selectedMonth]) * 100);

  function toggleDay(key) {
    setCompleted((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function resetProgress() {
    setCompleted(new Set());
    setShowReset(false);
  }

  return (
    <main className="page-shell">
      <div className="petal petal-one" />
      <div className="petal petal-two" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="Sakura Savings home">
          <span className="brand-icon"><Flower2 size={22} /></span>
          <span>Sakura <b>Savings</b></span>
        </a>
        <span className="year-pill"><CalendarDays size={15} /> 2027 challenge</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><Sprout size={15} /> LITTLE BY LITTLE, BLOOM BY BLOOM</div>
        <h1>Your savings journey<br /><em>starts with one peso.</em></h1>
        <p className="hero-copy">A gentle reminder that small steps can grow into something beautiful. Save the amount that matches each day of 2027.</p>
        <div className="hero-flower" aria-hidden="true">🌸</div>
      </section>

      <section className="summary-grid" aria-label="Savings summary">
        <article className="summary-card main-card">
          <div className="card-heading"><span className="summary-icon"><Wallet size={18} /></span><span>Total saved</span></div>
          <div className="big-amount">{PESO.format(savedTotal)}</div>
          <div className="muted-line">of {PESO.format(YEAR_TOTAL)} goal</div>
          <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
          <div className="progress-meta"><strong>{percent}%</strong><span>{completed.size} of 365 days completed</span></div>
        </article>
        <article className="summary-card">
          <div className="card-heading"><span className="summary-icon green"><TrendingUp size={18} /></span><span>Days completed</span></div>
          <div className="stat-number">{completed.size}<small> / 365</small></div>
          <p className="stat-note">Every little check counts.</p>
          <div className="mini-flower">✿</div>
        </article>
        <article className="summary-card">
          <div className="card-heading"><span className="summary-icon cream"><Heart size={18} /></span><span>Yearly goal</span></div>
          <div className="stat-number">{PESO.format(YEAR_TOTAL)}</div>
          <p className="stat-note">Your 2027 savings target.</p>
          <div className="mini-leaf">⌁</div>
        </article>
      </section>

      <section className="tracker-section">
        <div className="section-top">
          <div>
            <div className="eyebrow">YOUR DAILY CHECK-IN</div>
            <h2>Make room to <em>grow.</em></h2>
            <p className="section-copy">Tick a day when you’ve set that amount aside.</p>
          </div>
          <label className="month-select-wrap">
            <span>Choose month</span>
            <select value={selectedMonth} onChange={(event) => setSelectedMonth(Number(event.target.value))}>
              {MONTHS.map((month, index) => <option value={index} key={month}>{month}</option>)}
            </select>
          </label>
        </div>

        <div className="month-progress-card">
          <div className="month-progress-top">
            <div><span className="month-name">{MONTHS[selectedMonth]}</span><span className="month-caption"> monthly progress</span></div>
            <strong>{PESO.format(monthSaved)} <small> / {PESO.format(MONTH_TOTALS[selectedMonth])}</small></strong>
          </div>
          <div className="progress-track month-track"><span style={{ width: `${monthPercent}%` }} /></div>
          <div className="month-progress-bottom"><span>{monthDays.filter((item) => completed.has(item.key)).length} of {monthDays.length} days checked</span><strong>{monthPercent}%</strong></div>
        </div>

        <div className="day-grid">
          {monthDays.map((item) => {
            const checked = completed.has(item.key);
            return (
              <label className={`day-card ${checked ? 'is-checked' : ''}`} key={item.key}>
                <input type="checkbox" checked={checked} onChange={() => toggleDay(item.key)} />
                <span className="day-check">{checked ? <CheckCircle2 size={17} /> : <span className="empty-circle" />}</span>
                <span className="day-date">Day {item.day}</span>
                <strong>{PESO.format(item.amount)}</strong>
                <span className="day-hint">{checked ? 'Saved!' : 'Tap to save'}</span>
              </label>
            );
          })}
        </div>
        <div className="tracker-footer">
          <span><Flower2 size={15} /> You’re growing at your own pace.</span>
          <button className="reset-button" onClick={() => setShowReset(true)}><RotateCcw size={14} /> Reset progress</button>
        </div>
      </section>

      <section className="monthly-section">
        <div className="eyebrow">THE BIG PICTURE</div>
        <h2>12 months of <em>possibility.</em></h2>
        <p className="section-copy">Your target for each month, following the daily increasing-peso challenge.</p>
        <div className="monthly-list">
          {MONTHS.map((month, index) => {
            const days = DAYS.filter((item) => item.month === index);
            const amount = days.reduce((sum, item) => sum + (completed.has(item.key) ? item.amount : 0), 0);
            const ratio = Math.round((amount / MONTH_TOTALS[index]) * 100);
            return (
              <button className={`month-row ${selectedMonth === index ? 'active' : ''}`} key={month} onClick={() => { setSelectedMonth(index); document.querySelector('.tracker-section')?.scrollIntoView({ behavior: 'smooth' }); }}>
                <span className="month-row-name">{month}</span>
                <span className="month-row-bar"><i style={{ width: `${ratio}%` }} /></span>
                <span className="month-row-total">{PESO.format(MONTH_TOTALS[index])}</span>
                <span className="month-row-status">{ratio}%</span>
              </button>
            );
          })}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-flower">🌸</div>
        <p>Small savings. Soft beginnings. Beautiful things ahead.</p>
        <span>Made with care for your 2027 journey · Sakura Savings</span>
        <span className="creator-signature">Made with ♡ by Stacey Lynn Urbano</span>
      </footer>

      {showReset && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowReset(false); }}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="reset-title">
            <div className="modal-flower">🌸</div>
            <h3 id="reset-title">Start fresh?</h3>
            <p>This will clear all your checked days and reset your savings progress on this browser.</p>
            <div className="modal-actions">
              <button className="cancel-button" onClick={() => setShowReset(false)}>Keep my progress</button>
              <button className="confirm-button" onClick={resetProgress}>Reset progress</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
