import { useMemo, type ReactNode } from "react";
import type { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";
import { Controller, useFormState } from "react-hook-form";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { useColorTheme } from "@/hooks/useColorTheme";

type RHFInputProps<TFieldValues extends FieldValues> = {
  label: string;
  form: UseFormReturn<TFieldValues>;
  name: FieldPath<TFieldValues>;
  placeholder: string;
  /** Leading icon (e.g. mail, search). Pass icon with `color` from theme if needed. */
  leftIcon?: ReactNode;
  /** Trailing icon (e.g. visibility toggle). */
  rightIcon?: ReactNode;
};

export const RHFInput = <TFieldValues extends FieldValues>({
  form,
  name,
  placeholder,
  label,
  leftIcon,
  rightIcon,
}: RHFInputProps<TFieldValues>) => {
  const { control } = form;
  /** Subscribe to form state so errors re-render after submit (not only on Fast Refresh). */
  const { errors } = useFormState({ control, name });

  const theme = useColorTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        field: {
          marginBottom: 16,
          gap: 4,
        },
        label: {
          fontSize: 14,
          fontWeight: "600",
          marginBottom: 6,
          color: theme.text,
        },
        inputShell: {
          flexDirection: "row",
          alignItems: "center",
          minHeight: 48,
          borderRadius: 10,
          borderWidth: StyleSheet.hairlineWidth * 2,
          borderColor: theme.border,
          backgroundColor: theme.surface,
          paddingHorizontal: 12,
        },
        inputShellError: {
          borderColor: theme.error,
        },
        iconSlot: {
          justifyContent: "center",
          alignItems: "center",
        },
        iconLeft: {
          marginRight: 8,
        },
        iconRight: {
          marginLeft: 8,
        },
        input: {
          flex: 1,
          minHeight: 44,
          paddingVertical: 10,
          fontSize: 16,
          color: theme.text,
        },
        error: {
          marginTop: 6,
          fontSize: 13,
          color: theme.error,
        },
      }),
    [theme]
  );

  const error = errors[name];
  const hasError = Boolean(error);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <View style={[styles.inputShell, hasError && styles.inputShellError]}>
            {leftIcon ? (
              <View style={[styles.iconSlot, styles.iconLeft]}>{leftIcon}</View>
            ) : null}
            <TextInput
              style={styles.input}
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
              placeholder={placeholder}
              placeholderTextColor={theme.textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {rightIcon ? (
              <View style={[styles.iconSlot, styles.iconRight]}>
                {rightIcon}
              </View>
            ) : null}
          </View>
        )}
      />
      {hasError && <Text style={styles.error}>{error?.message as string}</Text>}
    </View>
  );
};
