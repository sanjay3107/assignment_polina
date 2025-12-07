import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DrugTable from './DrugTable';

const mockColumns = [
  { key: 'id', label: 'Id' },
  { key: 'code', label: 'Code' },
  { key: 'name', label: 'Name' },
  { key: 'company', label: 'Company' },
  { key: 'launchDate', label: 'Launch Date' }
];

const mockData = [
  {
    id: 1,
    code: '0006-0568',
    name: 'vorinostat (ZOLINZA)',
    company: 'Merck Sharp & Dohme Corp.',
    launchDate: '2004-02-14T23:01:10Z'
  },
  {
    id: 2,
    code: '68828-192',
    name: 'Avobenzone (CC Cream)',
    company: 'Jafra cosmetics International',
    launchDate: '2011-02-02T08:57:26Z'
  },
  {
    id: 3,
    code: '52125-617',
    name: 'Valacyclovir hydrochloride (Valacyclovir)',
    company: 'REMEDYREPACK INC.',
    launchDate: '2024-04-07T01:22:52Z'
  }
];

describe('DrugTable', () => {
  it('renders all columns from configuration', () => {
    render(
      <DrugTable columns={mockColumns} data={mockData} onCompanyClick={() => {}} />
    );

    mockColumns.forEach((col) => {
      expect(screen.getByText(col.label)).toBeInTheDocument();
    });
  });

  it('renders all drug rows', () => {
    render(
      <DrugTable columns={mockColumns} data={mockData} onCompanyClick={() => {}} />
    );

    expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
    expect(screen.getByText('Avobenzone (CC Cream)')).toBeInTheDocument();
    expect(screen.getByText('Valacyclovir hydrochloride (Valacyclovir)')).toBeInTheDocument();
  });

  it('calls onCompanyClick when company link is clicked', () => {
    const handleCompanyClick = vi.fn();
    render(
      <DrugTable
        columns={mockColumns}
        data={mockData}
        onCompanyClick={handleCompanyClick}
      />
    );

    const companyLink = screen.getByText('Merck Sharp & Dohme Corp.');
    fireEvent.click(companyLink);

    expect(handleCompanyClick).toHaveBeenCalledTimes(1);
    expect(handleCompanyClick).toHaveBeenCalledWith('Merck Sharp & Dohme Corp.');
  });

  it('filters data correctly when filtered data is passed', () => {
    // Simulate filtered data (only Merck)
    const filteredData = mockData.filter(
      (d) => d.company === 'Merck Sharp & Dohme Corp.'
    );

    render(
      <DrugTable
        columns={mockColumns}
        data={filteredData}
        onCompanyClick={() => {}}
      />
    );

    // Should show Merck drug
    expect(screen.getByText('vorinostat (ZOLINZA)')).toBeInTheDocument();
    // Should NOT show other companies' drugs
    expect(screen.queryByText('Avobenzone (CC Cream)')).not.toBeInTheDocument();
    expect(
      screen.queryByText('Valacyclovir hydrochloride (Valacyclovir)')
    ).not.toBeInTheDocument();
  });

  it('formats launch date according to locale', () => {
    render(
      <DrugTable columns={mockColumns} data={mockData} onCompanyClick={() => {}} />
    );

    // The date 2004-02-14 should be formatted (exact format depends on locale)
    // We check that the raw ISO string is NOT displayed
    expect(screen.queryByText('2004-02-14T23:01:10Z')).not.toBeInTheDocument();
  });
});
