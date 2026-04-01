import React from 'react';
import './card.css';
import { getAllDetails, roundToInteger, roundToPrecision } from '../utils/energyReadings.utils.';

const Cards = ({ readings }) => {
	const data = getAllDetails(readings);

	return (
		<div className='card-container'>
			<CardInfo title='Cost' value={roundToInteger(data.cost)} symbol='$' />
			<CardInfo title='Consumption' value={roundToInteger(data.consumption)} symbol='KWh' />
			<CardInfo title='Footprint' value={roundToPrecision(data.footprint, 4)} symbol='tonnes' />
		</div>
	);
};

const CardInfo = ({ title, value, symbol }) => {
	return (
		<div className='card shadow-2'>
			<h3>{title}</h3>
			<span>{value}</span>
			<span>{symbol}</span>
		</div>
	);
};

export default React.memo(Cards);
