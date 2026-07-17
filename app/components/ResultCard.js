import { StyleSheet, Text, View } from 'react-native';
import { ANALYSIS_DISCLAIMER } from '../constants/strings';

export default function ResultCard({ title, analysis, language }) {
  const lines = analysis
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {lines.map((line, index) => (
        <Text key={`${line}-${index}`} style={styles.line}>
          {line}
        </Text>
      ))}
      <Text style={styles.disclaimer}>
        {language === 'es' ? 'Solo con fines informativos. No es un diagnóstico médico.' : ANALYSIS_DISCLAIMER}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    marginTop: 18,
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
    marginBottom: 10,
  },
  line: {
    color: '#374151',
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 8,
  },
  disclaimer: {
    color: '#6b7280',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 10,
  },
});
