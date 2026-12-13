import React from 'react';

interface AstravLogoProps {
  className?: string;
  alt?: string;
}

export const AstravLogo: React.FC<AstravLogoProps> = ({
  className,
  alt = 'Astrav Logo',
}) => (
  <img
    src="/assets/astrav-logo-transparent.png"
    alt={alt}
    width={768}
    height={768}
    className={`object-contain ${className ?? ''}`}
    decoding="async"
  />
);
