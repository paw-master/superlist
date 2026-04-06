import { RHFButton } from "@/components/forms/RHFButton";
import { RHFInput } from "@/components/forms/RHFInput";
import { IconButton } from "@/components/input/IconButton";
import { useColorTheme } from "@/hooks/useColorTheme";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "expo-router";
import { useForm } from "react-hook-form";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";

const signUpSchema = z
  .object({
    firstName: z.string().min(1, { message: "First name is required" }),
    lastName: z.string().min(1, { message: "Last name is required" }),
    email: z
      .email({ message: "Invalid email address" })
      .min(1, { message: "Email is required" }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" }),
    confirmPassword: z
      .string()
      .min(1, { message: "Please confirm your password" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpFormType = z.infer<typeof signUpSchema>;

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
    gap: 48,
  },
  heading: {
    flexShrink: 0,
    gap: 12,
    width: "100%",
  },
  formPaper: {
    width: "100%",
    padding: 24,
    borderRadius: 16,
  },
  form: {
    gap: 16,
  },
  nameRow: {
    flexDirection: "row",
    gap: 12,
  },
  nameField: {
    flex: 1,
  },
  socialButtons: {
    flexDirection: "row",
    gap: 16,
    justifyContent: "center",
  },
  orSeparator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  orSeparatorLine: {
    flex: 1,
    height: 1,
  },
  orSeparatorText: {
    fontSize: 12,
  },
  footer: {
    alignItems: "center",
  },
});

const Page = () => {
  const theme = useColorTheme();

  const form = useForm<SignUpFormType>({
    resolver: zodResolver(signUpSchema),
    mode: "onSubmit",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit((data: SignUpFormType) => {
    Alert.alert(
      "Sign Up",
      `Name: ${data.firstName} ${data.lastName}\nEmail: ${data.email}`
    );
  });

  const onGooglePress = () => {
    Alert.alert("Google Pressed");
  };

  const onApplePress = () => {
    Alert.alert("Apple Pressed");
  };

  return (
    <SafeAreaView style={[{ flex: 1, backgroundColor: theme.background }]}>
      <KeyboardAvoidingView
        style={[{ flex: 1 }]}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 24}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.heading}>
            <Text
              style={{
                fontSize: 48,
                fontWeight: "bold",
                color: theme.text,
                textAlign: "center",
              }}
            >
              Curator
            </Text>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "500",
                color: theme.textSecondary,
                textAlign: "center",
              }}
            >
              Dive into your digital deep-sea sanctuary
            </Text>
          </View>
          <View style={[styles.formPaper, { backgroundColor: theme.paper }]}>
            <View style={styles.form}>
              <View style={styles.nameRow}>
                <View style={styles.nameField}>
                  <RHFInput
                    form={form}
                    name="firstName"
                    placeholder="First Name"
                    label="First Name"
                    leftIcon={
                      <FontAwesome
                        name="user"
                        size={20}
                        color={theme.textSecondary}
                      />
                    }
                  />
                </View>
                <View style={styles.nameField}>
                  <RHFInput
                    form={form}
                    name="lastName"
                    placeholder="Last Name"
                    label="Last Name"
                  />
                </View>
              </View>
              <RHFInput
                form={form}
                name="email"
                placeholder="Email"
                label="Email"
                leftIcon={
                  <FontAwesome
                    name="envelope"
                    size={20}
                    color={theme.textSecondary}
                  />
                }
              />
              <RHFInput
                form={form}
                name="password"
                placeholder="Password"
                label="Password"
                leftIcon={
                  <FontAwesome
                    name="lock"
                    size={24}
                    color={theme.textSecondary}
                  />
                }
              />
              <RHFInput
                form={form}
                name="confirmPassword"
                placeholder="Confirm Password"
                label="Confirm Password"
                leftIcon={
                  <FontAwesome
                    name="lock"
                    size={24}
                    color={theme.textSecondary}
                  />
                }
              />
              <RHFButton form={form} title="Sign Up" onPress={onSubmit} />
              <View style={styles.orSeparator}>
                <View
                  style={[
                    styles.orSeparatorLine,
                    { backgroundColor: theme.text },
                  ]}
                />
                <Text style={[styles.orSeparatorText, { color: theme.text }]}>
                  {" "}
                  OR CONTINUE WITH
                </Text>
                <View
                  style={[
                    styles.orSeparatorLine,
                    { backgroundColor: theme.text },
                  ]}
                />
              </View>
              <View style={styles.socialButtons}>
                <IconButton
                  icon={
                    <FontAwesome
                      name="google"
                      size={24}
                      color={theme.onPrimary}
                    />
                  }
                  variant="neutral"
                  onPress={onGooglePress}
                />
                <IconButton
                  icon={
                    <FontAwesome
                      name="apple"
                      size={24}
                      color={theme.onPrimary}
                    />
                  }
                  variant="neutral"
                  onPress={onApplePress}
                />
              </View>
            </View>
          </View>
          <View style={styles.footer}>
            <Text style={{ color: theme.text }}>
              Already have an account?{" "}
              <Link style={{ color: theme.textSecondary }} href="/sign-in">
                Sign in
              </Link>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Page;
