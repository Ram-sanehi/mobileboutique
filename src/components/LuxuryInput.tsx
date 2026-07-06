import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, ViewStyle, TextStyle } from 'react-native';
import { COLORS, SPACING, LAYOUT } from '../constants/theme';

interface LuxuryInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  error?: string;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  multiline?: boolean;
  numberOfLines?: number;
}

export default function LuxuryInput({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  error,
  style,
  inputStyle,
  multiline = false,
  numberOfLines = 1,
}: LuxuryInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label.toUpperCase()}</Text>
      <View
        style={[
          styles.inputContainer,
          multiline ? { height: 80, paddingVertical: SPACING.xs, justifyContent: 'flex-start' } : null,
          isFocused && styles.focusedBorder,
          error ? styles.errorBorder : null,
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.mutedBrown}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical={multiline ? 'top' : 'center'}
          style={[styles.input, multiline ? { height: '100%', width: '100%' } : null, inputStyle]}
        />
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
    width: '100%',
  },
  label: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1.5,
    marginBottom: SPACING.xs,
  },
  inputContainer: {
    height: 44,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.sm,
    paddingHorizontal: SPACING.md,
    justifyContent: 'center',
  },
  focusedBorder: {
    borderColor: COLORS.gold,
  },
  errorBorder: {
    borderColor: COLORS.error,
  },
  input: {
    fontSize: 14,
    color: COLORS.nearBlack,
    padding: 0, // Remove native paddings
    height: '100%',
  },
  errorText: {
    fontSize: 10,
    color: COLORS.error,
    marginTop: SPACING.xs,
    letterSpacing: 0.5,
  },
});
