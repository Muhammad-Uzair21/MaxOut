import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

const CATEGORIES = ['Chest', 'Legs', 'Core', 'Back', 'Arms', 'Shoulders', 'Full Body', 'Custom'];
const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export default function AddExerciseScreen({ navigation, route }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Exercise name is required.';
    if (!category) newErrors.category = 'Please select a category.';
    if (!difficulty) newErrors.difficulty = 'Please select a difficulty.';
    if (!description.trim()) newErrors.description = 'Description is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const newExercise = {
      id: Date.now().toString(),
      name: name.trim(),
      category,
      difficulty,
      duration: duration.trim() ? `${duration.trim()} min` : 'N/A',
      calories: calories.trim() ? `${calories.trim()} kcal` : 'N/A',
      description: description.trim(),
      image:
        imageUrl.trim() ||
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
      steps: [],
    };

    const existing = route.params?.customExercises || [];
    navigation.navigate('Home', {
      customExercises: [...existing, newExercise],
    });

    Alert.alert('Success!', `"${newExercise.name}" has been added to your exercises.`);
  };

  const Field = ({ label, children, error }) => (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Exercise</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.form}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Exercise Name */}
          <Field label="Exercise Name *" error={errors.name}>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              placeholder="e.g. Jump Rope"
              placeholderTextColor={COLORS.textLight}
              value={name}
              onChangeText={(t) => { setName(t); setErrors((e) => ({ ...e, name: null })); }}
            />
          </Field>

          {/* Category */}
          <Field label="Category *" error={errors.category}>
            <View style={styles.chipGroup}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.chip, category === cat && styles.chipSelected]}
                  onPress={() => { setCategory(cat); setErrors((e) => ({ ...e, category: null })); }}
                >
                  <Text style={[styles.chipText, category === cat && styles.chipTextSelected]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Field>

          {/* Difficulty */}
          <Field label="Difficulty *" error={errors.difficulty}>
            <View style={styles.chipGroup}>
              {DIFFICULTIES.map((diff) => (
                <TouchableOpacity
                  key={diff}
                  style={[styles.chip, difficulty === diff && styles.chipSelected]}
                  onPress={() => { setDifficulty(diff); setErrors((e) => ({ ...e, difficulty: null })); }}
                >
                  <Text style={[styles.chipText, difficulty === diff && styles.chipTextSelected]}>
                    {diff}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Field>

          {/* Duration & Calories */}
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Field label="Duration (min)">
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 10"
                  placeholderTextColor={COLORS.textLight}
                  keyboardType="numeric"
                  value={duration}
                  onChangeText={setDuration}
                />
              </Field>
            </View>
            <View style={{ width: 12 }} />
            <View style={{ flex: 1 }}>
              <Field label="Calories (kcal)">
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 80"
                  placeholderTextColor={COLORS.textLight}
                  keyboardType="numeric"
                  value={calories}
                  onChangeText={setCalories}
                />
              </Field>
            </View>
          </View>

          {/* Description */}
          <Field label="Description *" error={errors.description}>
            <TextInput
              style={[styles.input, styles.textArea, errors.description && styles.inputError]}
              placeholder="Describe the exercise, muscles targeted, tips..."
              placeholderTextColor={COLORS.textLight}
              value={description}
              onChangeText={(t) => { setDescription(t); setErrors((e) => ({ ...e, description: null })); }}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </Field>

          {/* Image URL */}
          <Field label="Image URL (optional)">
            <TextInput
              style={styles.input}
              placeholder="https://..."
              placeholderTextColor={COLORS.textLight}
              value={imageUrl}
              onChangeText={setImageUrl}
              autoCapitalize="none"
              keyboardType="url"
            />
            <Text style={styles.hint}>Leave empty to use a default image.</Text>
          </Field>

          {/* Submit */}
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.85}>
            <Ionicons name="add-circle-outline" size={20} color={COLORS.white} />
            <Text style={styles.submitText}>Add Exercise</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  form: {
    padding: 20,
    gap: 8,
    paddingBottom: 40,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  errorText: {
    fontSize: 11,
    color: COLORS.danger,
    marginTop: 4,
  },
  hint: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 4,
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: COLORS.white,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
});
