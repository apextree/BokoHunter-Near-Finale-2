const Event = {
    id: Date.now.toString(), // might be better to add more to this ID later to ensure uniqueness
    locationName: null,
    pointsEarned: null,
    imageUri: null,
    timestamp: new Date().toLocaleDateString(), // in case id and timestamp become different
};