require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 4000;

// Supabase configuration from environment variables
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

app.use(cors());
app.use(express.json());

// Table configuration endpoint
app.get('/api/config', (req, res) => {
  const config = {
    columns: [
      { key: 'id', label: 'Id' },
      { key: 'code', label: 'Code' },
      { key: 'name', label: 'Name' },
      { key: 'company', label: 'Company' },
      { key: 'launchDate', label: 'Launch Date' }
    ]
  };
  res.json(config);
});

// Drug data endpoint with optional company filter
app.get('/api/drugs', async (req, res) => {
  try {
    const { company } = req.query;
    
    let query = supabase
      .from('drugs')
      .select('*')
      .order('launch_date', { ascending: false });

    if (company) {
      query = query.ilike('company', company);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: error.message });
    }

    // Format data for frontend
    const formatted = data.map((d) => ({
      id: d.id,
      code: d.code,
      name: `${d.generic_name} (${d.brand_name})`,
      company: d.company,
      launchDate: d.launch_date
    }));

    res.json(formatted);
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Distinct companies endpoint
app.get('/api/companies', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('drugs')
      .select('company');

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: error.message });
    }

    const companies = [...new Set(data.map((d) => d.company))].sort();
    res.json(companies);
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log('Connected to Supabase');
});
