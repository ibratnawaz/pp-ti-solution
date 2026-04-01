import { APP_CONSTANTS } from '../constants/app.constants';

export const getCost = (reading) => reading * APP_CONSTANTS.COST_MULTIPLIER;

export const getConsumption = (reading) => Number.parseInt(reading);

export const getFootprint = (reading) => reading * APP_CONSTANTS.FOOTPRINT_MULTIPLIER;

export const roundToInteger = (num) => Number.parseInt(num);

export const roundToPrecision = (num, precision) => num.toFixed(precision);

export const getAllDetails = (readings) => {
	const data = {
		cost: 0,
		consumption: 0,
		footprint: 0,
	};

	readings.forEach(({ value }) => {
		data.cost += getCost(value);
		data.consumption += getConsumption(value);
		data.footprint += getFootprint(value);
	});

	return data;
};
