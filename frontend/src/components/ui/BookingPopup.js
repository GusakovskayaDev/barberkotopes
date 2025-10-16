// src/components/ui/BookingPopup.js
'use client';

import { useState } from 'react';

// Простая иконка в кружке
const SocialIcon = ({ name, href, color, initial }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: color,
      margin: '0 8px',
      textDecoration: 'none',
      color: 'white',
      fontWeight: 'bold',
      fontSize: '16px'
    }}
    aria-label={name}
  >
    {initial || name.charAt(0).toUpperCase()}
  </a>
);

export default function BookingPopup({ service, isOpen, onClose }) {
  if (!isOpen || !service) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.7)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px',
        boxSizing: 'border-box'
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '24px',
          borderRadius: '12px',
          maxWidth: '400px',
          width: '100%',
          textAlign: 'center',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ margin: '0 0 16px 0', fontSize: '20px' }}>Запись на услугу</h2>
        <p style={{ margin: '0 0 20px 0', color: '#555' }}>
          <strong>{service.title}</strong><br />
          Порода: {service.breedName}
        </p>
        <p style={{ marginBottom: '16px' }}>
          Чтобы записаться, звоните по номеру:<br />
          <a
            href="tel:+79000000000"
            style={{ color: '#0070f3', fontWeight: 'bold', textDecoration: 'none' }}
          >
            +7 (900) 000-00-00
          </a>
        </p>
        <p style={{ marginBottom: '16px' }}>Или пишите в социальные сети:</p>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <SocialIcon
            name="Telegram"
            href="https://t.me/ваш_ник"
            color="#0088cc"
            initial="T"
          />
          <SocialIcon
            name="WhatsApp"
            href="https://wa.me/79000000000"
            color="#25D366"
            initial="W"
          />
          <SocialIcon
            name="VK"
            href="https://vk.com/ваш_профиль"
            color="#0077ff"
            initial="V"
          />
        </div>
        <button
          onClick={onClose}
          style={{
            marginTop: '20px',
            padding: '8px 20px',
            backgroundColor: '#eee',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Закрыть
        </button>
      </div>
    </div>
  );
}