// Global Event model

export const createGlobalEvent = (id, createdAt, title, description, latitude, longitude, radius, isActive) => {
    return {
        id,
        createdAt,
        title,
        description,
        latitude,
        longitude,
        radius, // distance the user must be within to engage with the event
        isActive,
    };
};