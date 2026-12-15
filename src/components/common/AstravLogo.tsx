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
    src="/assets/astrav-logo.png"
    alt={alt}
    width={1536}
    height={1024}
    className={`object-contain ${className ?? ''}`}
    decoding="async"
  />
);
