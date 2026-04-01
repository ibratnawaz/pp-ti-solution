import { useEffect, useState } from 'react';
import { Sidebar } from './Sidebar.jsx';
import { EnergyConsumption } from './EnergyConsumption.jsx';
import { getReadings } from '../utils/reading';
import Cards from './Cards.jsx';

export const App = () => {
	const [readings, setReadings] = useState();

	useEffect(() => {
		getReadings().then(setReadings);
	}, []);

	if (!readings) {
		return null;
	}
	console.log(readings);
	return (
		<div className='background shadow-2 flex overflow-hidden'>
			<aside className='p3 menuWidth overflow-auto'>
				<Sidebar />
			</aside>
			<article className='bg-very-light-grey p3 flex-auto overflow-auto'>
				<EnergyConsumption readings={readings} />
				{/* 
            3 cards- cost, consumption, footprint
                  total-cost, total-consumption, total-footprint

        */}
			</article>
		</div>
	);
};
