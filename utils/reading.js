export const getReadings = async (length = 1200) => {
	const current = Date.now();
	const hour = 1000 * 60 * 60;
	return [...new Array(length)].map((_, index) => ({
		time: current - index * hour,
		value: Math.random() * 0.7 + 0.4,
	}));
};

export const groupByDay = (readings) => {
	const groupedByDay = readings.reduce((curr, { time, value }) => {
		const readingDate = new Date(time);
		const day = new Date(
			readingDate.getFullYear(),
			readingDate.getMonth(),
			readingDate.getDate(),
		).getTime();
		if (!curr[day]) curr[day] = 0;
		curr[day] += value;
		return curr;
	}, {});

	return Object.entries(groupedByDay).map(([day, value]) => ({
		time: Number(day),
		value,
	}));
};

export const groupByHours = (readings) => {
	const groupedByHour = readings.reduce((curr, { time, value }) => {
		const readingDate = new Date(time);
		const hour = new Date(
			readingDate.getFullYear(),
			readingDate.getMonth(),
			readingDate.getDate(),
			readingDate.getHours(),
		).getTime();
		if (!curr[hour]) curr[hour] = 0;
		curr[hour] += value;
		return curr;
	}, {});

	return Object.entries(groupedByHour).map(([hour, value]) => ({
		time: Number(hour),
		value,
	}));
};

export const getLast24Hours = (readings, referenceTime = Date.now()) => {
	const hourlyReadings = sortByTime(groupByHours(readings));
	const latestHour = new Date(referenceTime);
	latestHour.setMinutes(0, 0, 0);
	const latestHourTimestamp = latestHour.getTime();
	const valuesByHour = new Map(hourlyReadings.map((item) => [item.time, item.value]));

	return Array.from({ length: 24 }, (_, index) => {
		const time = latestHourTimestamp - (23 - index) * 60 * 60 * 1000;
		return {
			time,
			value: valuesByHour.get(time) || 0,
		};
	});
};

export const sortByTime = (readings) => {
	return [...readings].sort((readingA, readingB) => readingA.time - readingB.time);
};
