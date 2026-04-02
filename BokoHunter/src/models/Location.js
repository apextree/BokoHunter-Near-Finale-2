export const createLocation = (latitude, longitude, timestamp = Date.now()) => {
    return {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        timestamp,
    };
};