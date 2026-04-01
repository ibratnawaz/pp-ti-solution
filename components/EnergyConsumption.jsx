import { useEffect, useMemo, useState } from 'react';
import { renderChart } from '../utils/chart.js';
import { groupByDay, getLast24Hours, sortByTime } from '../utils/reading';
import Cards from './Cards.jsx';
import './energyConsumption.css';
import { APP_CONSTANTS } from '../constants/app.constants.js';

export const EnergyConsumption = ({ readings }) => {
	const containerId = 'usageChart';
	const [activeFilter, setActiveFilter] = useState(APP_CONSTANTS.FILTER_BY.LAST_30_DAYS);

	const dataForThirtyDays = useMemo(() => sortByTime(groupByDay(readings)).slice(-30), [readings]);
	const dataFor24Hours = useMemo(() => getLast24Hours(readings), [readings]);

	useEffect(() => {
		const data =
			activeFilter === APP_CONSTANTS.FILTER_BY.LAST_24_HOURS ? dataFor24Hours : dataForThirtyDays;

		renderChart(containerId, data, activeFilter === APP_CONSTANTS.FILTER_BY.LAST_24_HOURS);
	}, [containerId, dataForThirtyDays, dataFor24Hours, activeFilter]);

	const filterReadings = (filterBy) => {
		setActiveFilter(filterBy);
	};

	return (
		<>
			<h1 className='regular darkgray line-height-1 mb3'>Energy consumption</h1>
			<section className='mb3'>
				<button
					className='
              h5
              inline-block
              shadow-2
              pl2
              pr2
              pt1
              pb1
              roundedMore
              border-grey
              filter-button
              bold
            '
					onClick={() => filterReadings(APP_CONSTANTS.FILTER_BY.LAST_30_DAYS)}
				>
					Last 30 days
				</button>
				<button
					className='
              h5
              inline-block
              shadow-2
              pl2
              pr2
              pt1
              pb1
              roundedMore
              border-grey
              filter-button
              bold
              mx2
            '
					onClick={() => filterReadings(APP_CONSTANTS.FILTER_BY.LAST_24_HOURS)}
				>
					Last 24 hours
				</button>
			</section>
			<section className='chartHeight mb3'>
				<canvas id={containerId} />
			</section>

			<Cards
				readings={
					activeFilter === APP_CONSTANTS.FILTER_BY.LAST_24_HOURS
						? dataFor24Hours
						: dataForThirtyDays
				}
			/>
		</>
	);
};
