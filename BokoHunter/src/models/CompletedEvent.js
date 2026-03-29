// Note: Completed Events are LOCAL.
// CompletedEvents are the records of the user's data from events.
// I originally just called them "events" but that was confusing with the "events" that are the actual locations and activities.
// Eventually the parameters will just be the events themselves.
export const createCompletedEvent = (title, description, locationName, pointsEarned, imageUri) => {
    return {
        title: title,
        description: description,
        id: Date.now.toString(), // might be better to add more to this ID later to ensure uniqueness
        locationName: locationName,
        pointsEarned: pointsEarned,
        imageUri: imageUri,
        timestamp: new Date().toISOString(), // in case id and timestamp become different
        formattedDate: new Date().toLocaleDateString(),
    };
};