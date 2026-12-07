import React, { useRef } from 'react';
import {
  View,
  TextInput,
  type TextInputInstance,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, spacing } from '../../theme/spacing';
import { AppText } from './Text';

export interface OtpFieldProps {
  code: string;
  onChangeCode: (code: string) => void;
  length?: number;
}

export const OtpField: React.FC<OtpFieldProps> = ({
  code,
  onChangeCode,
  length = 6,
}) => {
  const { colors } = useTheme();
  const inputRef = useRef<TextInputInstance>(null);

  const boxes = Array.from({ length }, (_, i) => i);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.boxesContainer}
        onPress={() => inputRef.current?.focus()}
      >
        {boxes.map((index) => {
          const char = code[index] || '';
          const isCurrent = index === code.length;
          const isFilled = Boolean(char);

          return (
            <View
              key={index}
              style={[
                styles.box,
                {
                  backgroundColor: colors.inputBg,
                  borderColor: isCurrent
                    ? colors.primary
                    : isFilled
                    ? colors.borderFocus
                    : colors.border,
                  borderWidth: isCurrent || isFilled ? 1.8 : 1,
                },
              ]}
            >
              <AppText variant="h2" weight="bold" color={colors.textMain}>
                {char}
              </AppText>
            </View>
          );
        })}
      </Pressable>

      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={(text) => {
          const sanitized = text.replace(/[^0-9]/g, '').slice(0, length);
          onChangeCode(sanitized);
        }}
        keyboardType="number-pad"
        maxLength={length}
        style={styles.hiddenInput}
        autoFocus={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  boxesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  box: {
    width: 46,
    height: 52,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
});
