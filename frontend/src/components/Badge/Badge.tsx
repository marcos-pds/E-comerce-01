import React from 'react';
import './Badge.css'; // Vamos criar o CSS simples logo após

interface BadgeProps {
  text: string;
  variant: 'success' | 'danger' | 'warning';
}

export const Badge = ({ text, variant }: BadgeProps) => {
  return (
    <span className={`badge badge--${variant}`}>
      {text}
    </span>
  );
};