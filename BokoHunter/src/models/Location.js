export const createLocation = (latitude, longitude, timestamp = Date.now()) => {
    return {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        timestamp,

        // Helpers
        //Formatted coordinates for Google Maps or React Native Maps
        toCoordinate() {
            return {
                latitude: this.latitude,
                longitude: this.longitude,
            };
        },

        // Formatted string for debugging
        toString() {
            return `Location(lat: ${this.latitude}, long: ${this.longitude}, time: ${new Date(this.timestamp).toLocaleString()})`;
        },

        // Mapping for Supabase
        toApi() {
            return {
                latitude: this.latitude,
                longitude: this.longitude,
                timestamp: new Date(this.timestamp).toISOString(),
            };
        }
    };
};