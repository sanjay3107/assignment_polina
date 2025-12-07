import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box
} from '@mui/material';
import DrugTable from './components/DrugTable';

function App() {
  const [config, setConfig] = useState(null);
  const [drugs, setDrugs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState('');

  // Fetch table configuration
  useEffect(() => {
    fetch('/api/config')
      .then((res) => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);

  // Fetch companies for dropdown
  useEffect(() => {
    fetch('/api/companies')
      .then((res) => res.json())
      .then(setCompanies)
      .catch(console.error);
  }, []);

  // Fetch drug data (filtered by company if selected)
  useEffect(() => {
    const url = selectedCompany
      ? `/api/drugs?company=${encodeURIComponent(selectedCompany)}`
      : '/api/drugs';
    fetch(url)
      .then((res) => res.json())
      .then(setDrugs)
      .catch(console.error);
  }, [selectedCompany]);

  const handleCompanyChange = (event) => {
    setSelectedCompany(event.target.value);
  };

  const handleCompanyClick = (company) => {
    setSelectedCompany(company);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Drug Information
      </Typography>

      <Box sx={{ mb: 3, minWidth: 200, maxWidth: 400 }}>
        <FormControl fullWidth size="small">
          <InputLabel id="company-filter-label">Filter by Company</InputLabel>
          <Select
            labelId="company-filter-label"
            id="company-filter"
            value={selectedCompany}
            label="Filter by Company"
            onChange={handleCompanyChange}
          >
            <MenuItem value="">
              <em>All Companies</em>
            </MenuItem>
            {companies.map((company) => (
              <MenuItem key={company} value={company}>
                {company}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {config && (
        <DrugTable
          columns={config.columns}
          data={drugs}
          onCompanyClick={handleCompanyClick}
        />
      )}
    </Container>
  );
}

export default App;
