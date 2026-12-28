import { Pressable, Text } from "react-native";

interface AuthSwitchLinkProps {
  question: string;
  linkText: string;
  onPress: () => void;
}

const AuthSwitchLink = ({ question, linkText, onPress }: AuthSwitchLinkProps) => {
  return (
    <Pressable className="flex-row justify-center py-4" onPress={onPress}>
      <Text className="text-sm text-ink-muted">{question} </Text>
      <Text className="text-sm font-bold text-ink">{linkText}</Text>
    </Pressable>
  );
};

export default AuthSwitchLink;
