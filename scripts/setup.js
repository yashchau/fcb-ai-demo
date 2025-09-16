#!/usr/bin/env node

/**
 * FCB AI Demo Setup Script
 * This script prepares the demo environment
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 FCB AI Demo Setup Starting...\n');

// Check if .env.local exists
const envPath = path.join(__dirname, '.env.local');
if (!fs.existsSync(envPath)) {
  console.log('⚠️  .env.local not found. Please copy env.example to .env.local and configure your API keys.');
  console.log('   Run: cp env.example .env.local');
  console.log('   Then edit .env.local with your actual API keys.\n');
} else {
  console.log('✅ Environment configuration found\n');
}

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 18) {
  console.log('❌ Node.js version 18+ required. Current version:', nodeVersion);
  console.log('   Please upgrade Node.js: https://nodejs.org/\n');
  process.exit(1);
} else {
  console.log('✅ Node.js version check passed:', nodeVersion, '\n');
}

// Check if node_modules exists
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('📦 Installing dependencies...');
  console.log('   Run: npm install\n');
} else {
  console.log('✅ Dependencies already installed\n');
}

// Create demo data directory
const demoDataPath = path.join(__dirname, 'src', 'data');
if (!fs.existsSync(demoDataPath)) {
  fs.mkdirSync(demoDataPath, { recursive: true });
  console.log('✅ Created demo data directory\n');
}

// Generate demo data
const demoData = {
  campaigns: [
    {
      id: 'demo-campaign-1',
      name: 'Summer Collection Launch',
      status: 'active',
      budget: 50000,
      startDate: '2024-06-01',
      endDate: '2024-08-31'
    },
    {
      id: 'demo-campaign-2',
      name: 'Holiday Special',
      status: 'planning',
      budget: 75000,
      startDate: '2024-11-01',
      endDate: '2024-12-31'
    }
  ],
  users: [
    {
      id: 'demo-user-1',
      name: 'Sarah Johnson',
      role: 'Creative Director',
      email: 'sarah.johnson@fcb.com'
    },
    {
      id: 'demo-user-2',
      name: 'Mike Chen',
      role: 'Account Manager',
      email: 'mike.chen@fcb.com'
    }
  ],
  content: [
    {
      id: 'demo-content-1',
      type: 'ad_copy',
      title: 'Summer Collection Headline',
      content: 'Discover Your Perfect Summer Style',
      status: 'approved',
      createdBy: 'demo-user-1'
    }
  ]
};

fs.writeFileSync(
  path.join(demoDataPath, 'demo-data.json'),
  JSON.stringify(demoData, null, 2)
);

console.log('✅ Demo data generated\n');

// Final setup instructions
console.log('🎯 Setup Complete! Next steps:\n');
console.log('1. Configure your API keys in .env.local');
console.log('2. Run: npm install');
console.log('3. Run: npm run dev');
console.log('4. Open: http://localhost:3000');
console.log('5. Follow the demo script in demo-script.md\n');

console.log('📋 Pre-demo checklist available in setup-checklist.md');
console.log('📖 Demo notes available in docs/demo-notes.md\n');

console.log('🎉 Ready for your FCB AI Demo!');

