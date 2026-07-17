import { Pressable, StyleSheet, Text, View } from 'react-native';

const OPTIONS = [
  { label: 'English', value: 'en' },
  { label: 'Español', value: 'es' },
];

export default function LanguageToggle({ language, onChangeLanguage }) {
  return (
    <View style={styles.wrapper}>
      {OPTIONS.map((option) => {
        const selected = option.value === language;

        return (
          <Pressable
            key={option.value}
            onPress={() => onChangeLanguage(option.value)}
            style={[styles.button, selected && styles.buttonSelected]}
          >
            <Text style={[styles.buttonText, selected && styles.buttonTextSelected]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#e0e7ff',
    borderRadius: 16,
    flexDirection: 'row',
    marginBottom: 18,
    padding: 4,
  },
  button: {
    borderRadius: 12,
    flex: 1,
    paddingVertical: 12,
  },
  buttonSelected: {
    backgroundColor: '#4f46e5',
  },
  buttonText: {
    color: '#3730a3',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  buttonTextSelected: {
    color: '#ffffff',
  },
});
