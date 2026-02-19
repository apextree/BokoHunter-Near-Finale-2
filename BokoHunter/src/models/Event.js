export const createEvent = (locationName, pointsEarned, imageUri) => {
    return {
        id: Date.now.toString(), // might be better to add more to this ID later to ensure uniqueness
        locationName: locationName,
        pointsEarned: pointsEarned,
        imageUri: imageUri,
        timestamp: new Date().toISOString(), // in case id and timestamp become different
        formattedDate: new Date().toLocaleDateString(),
    };
};