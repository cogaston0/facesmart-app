import { StatusBar } from 'expo-status-bar';
import { useMemo, useState, useCallback } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import ImagePickerCard from './app/components/ImagePickerCard';
import LanguageToggle from './app/components/LanguageToggle';
import ResultCard from './app/components/ResultCard';
import { ANALYSIS_DISCLAIMER, strings } from './app/constants/strings';
import { analyzeFace } from './app/services/api';

export default function App() {
  const [language, setLanguage] = useState('en');
  const [selectedImage, setSelectedImage] = useState(null);
  const [analysis, setAnalysis] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const t = useMemo(() => strings[language], [language]);

  const handleAssetSelection = useCallback(async (result) => {
    if (result.canceled || !result.assets?.length) {
      return;
    }

    const asset = result.assets[0];

    if (!asset.base64) {
      setError(t.base64Error);
      return;
    }

    const imageSizeInMB = (asset.base64.length * 0.75) / (1024 * 1024);
    if (imageSizeInMB > 5) {
      setError(t.imageTooLarge || 'Image size exceeds 5MB. Please choose a smaller image.');
      return;
    }

    setSelectedImage({
      uri: asset.uri,
      base64: asset.base64,
      fileName: asset.fileName || 'face-image',
      mimeType: asset.mimeType || 'image/jpeg',
    });
    setAnalysis('');
    setError('');
  }, [t]);

  const requestPermission = useCallback(async (requestFn, deniedMessage) => {
    const permission = await requestFn();
    if (!permission.granted) {
      setError(deniedMessage);
      return false;
    }
    return true;
  }, []);

  const pickFromLibrary = useCallback(async () => {
    setError('');

    const granted = await requestPermission(
      ImagePicker.requestMediaLibraryPermissionsAsync,
      t.libraryPermissionDenied,
    );

    if (!granted) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.7,
        base64: true,
      });

      await handleAssetSelection(result);
    } catch (err) {
      console.error('Image picker error:', err);
      setError(t.genericError);
    }
  }, [requestPermission, handleAssetSelection, t]);

  const takePhoto = useCallback(async () => {
    setError('');

    const available = await ImagePicker.getCameraPermissionsAsync().catch(() => null);
    if (available === null) {
      setError(t.cameraUnavailable);
      return;
    }

    const granted = await requestPermission(
      ImagePicker.requestCameraPermissionsAsync,
      t.cameraPermissionDenied,
    );

    if (!granted) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.7,
        base64: true,
        cameraType: ImagePicker.CameraType.front,
      });

      await handleAssetSelection(result);
    } catch (err) {
      console.error('Camera error:', err);
      setError(t.cameraUnavailable);
    }
  }, [requestPermission, handleAssetSelection, t]);

  const submitForAnalysis = useCallback(async () => {
    if (!selectedImage?.base64) {
      setError(t.noImageError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await analyzeFace({
        imageBase64: selectedImage.base64,
        mediaType: selectedImage.mimeType,
        language,
      });

      setAnalysis(response.analysis);
    } catch (submissionError) {
      const errorMsg = submissionError.message || t.genericError || 'Unable to analyze the image. Please try again.';
      console.error('Analysis error:', submissionError);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  }, [selectedImage, language, t]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.eyebrow}>SkinWise Routine ✨</Text>
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>{t.subtitle}</Text>

        <LanguageToggle language={language} onChangeLanguage={setLanguage} />

        <View style={styles.disclaimerBox}>
          <Text style={styles.disclaimerLabel}>{t.disclaimerLabel}</Text>
          <Text style={styles.disclaimerText}>{t.disclaimer}</Text>
          {language === 'es' ? (
            <Text style={styles.disclaimerTextSecondary}>{ANALYSIS_DISCLAIMER}</Text>
          ) : null}
        </View>

        <ImagePickerCard
          title={t.imageCardTitle}
          description={t.imageCardDescription}
          placeholderHint={t.imageCardPlaceholder}
          imageUri={selectedImage?.uri}
          onPickImage={pickFromLibrary}
          onTakePhoto={takePhoto}
          onAnalyze={submitForAnalysis}
          pickLabel={t.pickImage}
          cameraLabel={t.takePhoto}
          analyzeLabel={loading ? t.loading : t.analyze}
          isAnalyzing={loading}
        />

        {loading ? (
          <View style={styles.loadingCard}>
            <ActivityIndicator size="large" color="#4f46e5" />
            <Text style={styles.loadingText}>{t.loadingDescription}</Text>
          </View>
        ) : null}

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {analysis ? <ResultCard title={t.resultTitle} analysis={analysis} language={language} /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#eef2ff',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  eyebrow: {
    color: '#4338ca',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  title: {
    color: '#111827',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 8,
  },
  subtitle: {
    color: '#4b5563',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 8,
    marginBottom: 20,
  },
  disclaimerBox: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    shadowColor: '#111827',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  disclaimerLabel: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  disclaimerText: {
    color: '#374151',
    fontSize: 14,
    lineHeight: 21,
  },
  disclaimerTextSecondary: {
    color: '#6b7280',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
  loadingCard: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    marginTop: 18,
    padding: 20,
  },
  loadingText: {
    color: '#4b5563',
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 16,
  },
});
