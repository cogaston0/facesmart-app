import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ImagePickerCard({
  title,
  description,
  placeholderHint,
  imageUri,
  onPickImage,
  onTakePhoto,
  onAnalyze,
  pickLabel,
  cameraLabel,
  analyzeLabel,
  isAnalyzing,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.preview} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderIcon}>📸</Text>
          <Text style={styles.placeholderText}>{placeholderHint}</Text>
        </View>
      )}

      <View style={styles.buttonRow}>
        <Pressable onPress={onPickImage} style={[styles.button, styles.secondaryButton]}>
          <Text style={styles.secondaryButtonText}>{pickLabel}</Text>
        </Pressable>
        <Pressable onPress={onTakePhoto} style={[styles.button, styles.secondaryButton]}>
          <Text style={styles.secondaryButtonText}>{cameraLabel}</Text>
        </Pressable>
      </View>

      <Pressable onPress={onAnalyze} disabled={isAnalyzing} style={[styles.button, styles.primaryButton, isAnalyzing && styles.disabledButton]}>
        <Text style={styles.primaryButtonText}>{analyzeLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    shadowColor: '#111827',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  title: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '700',
  },
  description: {
    color: '#4b5563',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  preview: {
    width: '100%',
    height: 260,
    borderRadius: 16,
    marginTop: 16,
  },
  placeholder: {
    alignItems: 'center',
    backgroundColor: '#eef2ff',
    borderColor: '#c7d2fe',
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 1,
    height: 260,
    justifyContent: 'center',
    marginTop: 16,
    paddingHorizontal: 24,
  },
  placeholderIcon: {
    fontSize: 44,
    marginBottom: 12,
  },
  placeholderText: {
    color: '#4338ca',
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  button: {
    alignItems: 'center',
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  secondaryButton: {
    backgroundColor: '#eef2ff',
    flex: 1,
  },
  secondaryButtonText: {
    color: '#3730a3',
    fontSize: 14,
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: '#4f46e5',
    marginTop: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.7,
  },
});
