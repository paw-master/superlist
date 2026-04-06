import { HomeHeader } from "@/components/HomeHeader";
import { Stack } from "expo-router";

export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        header: () => <HomeHeader />,
      }}
    />
  );
}
