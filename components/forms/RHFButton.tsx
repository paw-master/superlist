import { useColorTheme } from "@/hooks/useColorTheme";
import { useMemo } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { useFormState } from "react-hook-form";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
} from "react-native";

type RHFButtonProps<TFieldValues extends FieldValues> = Omit<
  PressableProps,
  "children"
> & {
  form: UseFormReturn<TFieldValues>;
  title: string;
};

export const RHFButton = <TFieldValues extends FieldValues>({
  form,
  title,
  disabled,
  style: styleFromParent,
  ...rest
}: RHFButtonProps<TFieldValues>) => {
  const { control } = form;
  const { isSubmitting } = useFormState({ control });
  const isDisabled = disabled ?? isSubmitting;

  const theme = useColorTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        shadowWrap: {
          alignSelf: "stretch",
          borderRadius: 9999,
          // Soft amber glow under the pill (iOS + Android)
          shadowColor: theme.primary,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 2,
        },
        pressable: {
          alignItems: "center",
          justifyContent: "center",
          minHeight: 52,
          paddingVertical: 14,
          paddingHorizontal: 28,
          borderRadius: 16,
          backgroundColor: theme.primary,
        },
        label: {
          color: theme.onPrimary,
          fontSize: 15,
          fontWeight: "700",
          letterSpacing: 1.2,
        },
        pressed: {
          opacity: 0.92,
        },
        disabled: {
          opacity: 0.5,
        },
      }),
    [theme]
  );

  return (
    <View style={styles.shadowWrap}>
      <Pressable
        accessibilityRole="button"
        disabled={isDisabled}
        style={(state) => {
          const { pressed } = state;
          const extra =
            typeof styleFromParent === "function"
              ? styleFromParent(state)
              : styleFromParent;
          return [
            styles.pressable,
            extra,
            pressed && !isDisabled && styles.pressed,
            isDisabled && styles.disabled,
          ];
        }}
        {...rest}
      >
        <Text style={styles.label}>{title}</Text>
      </Pressable>
    </View>
  );
};
