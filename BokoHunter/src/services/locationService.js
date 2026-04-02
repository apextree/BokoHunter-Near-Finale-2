import * as Location from 'expo-location';
import { createLocation } from '../models/Location';

export const getCurrentLocation = async () => {
    try {
            let { coords } = await Location.getCurrentPositionAsync({
                accuracy: Location.accuracy.Balanced,
            });
            return createLocation(coords.latitude, coords.longitude);
    }
    catch (error) {
        console.error('Error getting location:', error);
        return null;
    }
}

export const getLocationPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
}