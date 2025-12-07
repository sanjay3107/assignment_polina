import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Link
} from '@mui/material';

/**
 * Format ISO date string to user's locale format
 */
function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleDateString(undefined, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

function DrugTable({ columns, data, onCompanyClick }) {
  const renderCell = (row, column) => {
    const value = row[column.key];

    if (column.key === 'launchDate') {
      return formatDate(value);
    }

    if (column.key === 'company') {
      return (
        <Link
          component="button"
          variant="body2"
          onClick={() => onCompanyClick(value)}
          sx={{ textAlign: 'left' }}
        >
          {value}
        </Link>
      );
    }

    return value;
  };

  return (
    <TableContainer component={Paper} elevation={2}>
      <Table size="small" aria-label="drug information table">
        <TableHead>
          <TableRow sx={{ backgroundColor: 'primary.main' }}>
            {columns.map((col) => (
              <TableCell
                key={col.key}
                sx={{ color: 'white', fontWeight: 'bold' }}
              >
                {col.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow
              key={row.id}
              hover
              sx={{ '&:nth-of-type(odd)': { backgroundColor: 'action.hover' } }}
            >
              {columns.map((col) => (
                <TableCell key={col.key}>{renderCell(row, col)}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default DrugTable;
