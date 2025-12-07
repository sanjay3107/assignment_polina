require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function seedDatabase() {
  console.log('Loading drug data from JSON file...');
  
  const drugDataPath = path.join(__dirname, '..', 'drugData 2025[48].json');
  const rawData = fs.readFileSync(drugDataPath, 'utf-8');
  const drugData = JSON.parse(rawData);
  
  console.log(`Loaded ${drugData.length} records`);

  // Transform data for Supabase
  const records = drugData.map((item, index) => ({
    code: item.code,
    generic_name: item.genericName,
    brand_name: item.brandName,
    company: item.company,
    launch_date: item.launchDate
  }));

  // Insert in batches of 100
  const batchSize = 100;
  let inserted = 0;

  for (let i = 0; i < records.length; i += batchSize) {
    const batch = records.slice(i, i + batchSize);
    
    const { data, error } = await supabase
      .from('drugs')
      .insert(batch);

    if (error) {
      console.error(`Error inserting batch ${i / batchSize + 1}:`, error.message);
      
      if (error.message.includes('relation "drugs" does not exist')) {
        console.log('\n⚠️  The "drugs" table does not exist yet.');
        console.log('Please create it in Supabase SQL Editor with this query:\n');
        console.log(`
CREATE TABLE drugs (
  id SERIAL PRIMARY KEY,
  code TEXT NOT NULL,
  generic_name TEXT NOT NULL,
  brand_name TEXT NOT NULL,
  company TEXT NOT NULL,
  launch_date TIMESTAMPTZ NOT NULL
);

-- Enable Row Level Security but allow public read
ALTER TABLE drugs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" ON drugs
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert" ON drugs
  FOR INSERT WITH CHECK (true);
`);
        return;
      }
    } else {
      inserted += batch.length;
      console.log(`Inserted ${inserted}/${records.length} records`);
    }
  }

  console.log('\n✅ Database seeded successfully!');
}

seedDatabase().catch(console.error);
