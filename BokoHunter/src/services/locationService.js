import * as Location from 'expo-location';
import { createLocation } from '../models/Location';

export const getCurrentLocation = async () => {
    let { coords } = await Location.getCurrentPositionAsync({
        accuracy: Location.accuracy.Balanced,
    });
    return createLocation(coords.latitude, coords.longitude);
}