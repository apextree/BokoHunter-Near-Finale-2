import React, { useState, useRef, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator, Animated } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../theme/colors';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] = MediaLibrary.usePermissions();
  const [locationPermission, setLocationPermission] = useState(null);
  const [facing, setFacing] = useState('back');
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [photoLocation, setPhotoLocation] = useState(null);
  const [capturing, setCapturing] = useState(false);
  const [saving, setSaving] = useState(false);
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const cameraRef = useRef(null);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status === 'granted');
    })();
  }, []);

  const showSavedToast = useCallback(() => {
    toastOpacity.setValue(1);
    Animated.timing(toastOpacity, {
      toValue: 0,
      duration: 1500,
      delay: 800,
      useNativeDriver: true,
    }).start();
  }, [toastOpacity]);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={64} color={colors.maroon} />
          <Text style={styles.permissionText}>Camera permission is required</Text>
          <TouchableOpacity testID="permission-button" style={styles.permissionButton} onPress={requestPermission}>
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  async function takePicture() {
    if (!cameraRef.current || capturing) return;
    setCapturing(true);
    try {
      const [photo, location] = await Promise.all([
        cameraRef.current.takePictureAsync({
          quality: 1,
          skipProcessing: false,
        }),
        locationPermission
          ? Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High })
          : Promise.resolve(null),
      ]);

      const geoData = location
        ? {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            altitude: location.coords.altitude,
            timestamp: location.timestamp,
          }
        : null;

      setCapturedPhoto(photo);
      setPhotoLocation(geoData);

      if (geoData) {
        console.log('Photo geotagged:', geoData);
      } else {
        console.warn('Location unavailable — photo saved without geotag.');
      }
    } finally {
      setCapturing(false);
    }
  }


  async function savePhoto() {
    if (!capturedPhoto || saving) return;
    setSaving(true);

    try {
      let currentPermission = mediaPermission;
      if (!currentPermission?.granted) {
        currentPermission = await requestMediaPermission();
        if (!currentPermission?.granted) return;
      }

      await MediaLibrary.saveToLibraryAsync(capturedPhoto.uri);
      showSavedToast();
    } finally {
      setSaving(false);
    }
  }


  function handleRetake() {
    setCapturedPhoto(null);
    setPhotoLocation(null);
  }

  function handleOkay() {
    setCapturedPhoto(null);
    setPhotoLocation(null);
    navigation.navigate('Map');
  }

  if (capturedPhoto) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.previewContainer}>
          <Image testID="photo-preview" source={{ uri: capturedPhoto.uri }} style={styles.preview} />
          <Animated.View style={[styles.savedToast, { opacity: toastOpacity }]} pointerEvents="none">
            <Ionicons name="checkmark-circle" size={14} color={colors.maroon} />
            <Text style={styles.savedToastText}>Saved to gallery</Text>
          </Animated.View>
        </View>
        <View style={styles.reviewBar}>
          <TouchableOpacity testID="retake-button" style={styles.retakeButton} onPress={handleRetake}>
            <Ionicons name="close" size={18} color={colors.white} />
            <Text style={styles.reviewButtonText}>Retake</Text>
          </TouchableOpacity>
          <TouchableOpacity testID="save-button" style={styles.downloadButton} onPress={savePhoto} disabled={saving}>
            {saving ? (
              <ActivityIndicator size="small" color={colors.maroon} />
            ) : (
              <Ionicons name="download-outline" size={20} color={colors.maroon} />
            )}
          </TouchableOpacity>
          <TouchableOpacity testID="okay-button" style={styles.okayButton} onPress={handleOkay}>
            <Ionicons name="checkmark" size={18} color={colors.white} />
            <Text style={styles.reviewButtonText}>Okay</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <CameraView testID="camera-view" style={styles.camera} facing={facing} ref={cameraRef} />
      <View style={styles.controlsOverlay}>
        <TouchableOpacity testID="flip-button" style={styles.flipButton} onPress={toggleCameraFacing}>
          <Ionicons name="camera-reverse-outline" size={28} color={colors.white} />
        </TouchableOpacity>

        <TouchableOpacity
          testID="capture-button"
          style={styles.captureButton}
          onPress={takePicture}
          disabled={capturing}
          activeOpacity={0.7}
        >
          {capturing ? (
            <ActivityIndicator color={colors.maroon} size="small" />
          ) : (
            <View style={styles.captureButtonInner} />
          )}
        </TouchableOpacity>

        <View style={styles.spacer} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  controlsOverlay: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 40,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  captureButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.15)',
  },
  flipButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(109, 26, 28, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spacer: {
    width: 48,
  },
  previewContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  preview: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    borderRadius: 10,
  },
  savedToast: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gold,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 5,
  },
  savedToastText: {
    color: colors.maroon,
    fontSize: 12,
    fontWeight: '700',
  },
  reviewBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#000',
    gap: 16,
  },
  retakeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.maroon,
    paddingVertical: 10,
    borderRadius: 24,
    gap: 6,
  },
  okayButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.maroon,
    paddingVertical: 10,
    borderRadius: 24,
    gap: 6,
  },
  downloadButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.maroon,
  },
  permissionText: {
    fontSize: 18,
    color: colors.white,
    marginTop: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  permissionButton: {
    backgroundColor: colors.gold,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  permissionButtonText: {
    color: colors.maroon,
    fontSize: 16,
    fontWeight: '600',
  },
});
