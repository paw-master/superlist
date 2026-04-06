import { palette } from "@/constants/color";
import { Pressable } from "react-native";

type IconButtonProps = {
  icon: React.ReactNode;
  variant: "primary" | "secondary" | "tertiary" | "neutral";
  onPress: () => void;
};

export const IconButton = ({ icon, variant, onPress }: IconButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: palette[variant][700],
        padding: 12,
        borderRadius: 12,
      }}
    >
      {icon}
    </Pressable>
  );
};
