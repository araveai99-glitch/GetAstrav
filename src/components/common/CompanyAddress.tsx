import React from 'react';
import { companyAddress, companyStructuredData } from '../../data/company';

interface CompanyAddressProps {
  className?: string;
}

export const CompanyAddress: React.FC<CompanyAddressProps> = ({ className }) => (
  <address className={className}>
    {companyAddress.lines.map((line) => (
      <span key={line} className="block">
        {line}
      </span>
    ))}
  </address>
);

export const CompanyStructuredData: React.FC = () => (
  <script type="application/ld+json">{JSON.stringify(companyStructuredData)}</script>
);
