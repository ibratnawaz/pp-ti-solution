import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { App } from './App.jsx';
import { expect, it, vi } from 'vitest';

vi.mock('../utils/chart.js');
vi.mock('../utils/reading', async (importOriginal) => {
	const actual = await importOriginal();
	return {
		...actual,
		getReadings: vi.fn(() =>
			Promise.resolve([
				{ time: 1775038248150, value: 0.7191178529540152 },
				{ time: 1775034648150, value: 0.6090441936947646 },
				{ time: 1775031048150, value: 1.0737920489394939 },
				{ time: 1775027448150, value: 0.7320743611298037 },
				{ time: 1775023848150, value: 0.8280019396212728 },
				{ time: 1775020248150, value: 0.5529664269788588 },
			]),
		),
	};
});

describe('App', () => {
	it('renders energy dashboard', async () => {
		render(<App />);
		const heading = await screen.findByRole('heading', { level: 1 });
		expect(heading).toHaveTextContent('Energy consumption');
	});

	it('renders energy consumption chart', async () => {
		// render mock data with chart container
		render(<App />);
		expect(document.getElementById('usageChart')).toBeInTheDocument();
	});
});
