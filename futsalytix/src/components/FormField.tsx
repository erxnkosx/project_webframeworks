import { Text, TextInput, View } from "react-native";
import { colors } from "../theme";

interface FormFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  password?: boolean;
  email?: boolean;
  helperText?: string;
}

const FormField = ({
  label,
  placeholder,
  value,
  onChangeText,
  password,
  email,
  helperText,
}: FormFieldProps) => {
  return (
    <View className="mb-5">
      <Text className="mb-2 text-sm font-semibold text-ink">{label}</Text>
      <TextInput
        className="h-12 rounded-lg bg-surface-field px-4 text-base text-ink"
        placeholder={placeholder}
        placeholderTextColor={colors.inkMuted}
        secureTextEntry={password}
        keyboardType={email ? "email-address" : "default"}
        autoCapitalize={email ? "none" : "sentences"}
        value={value}
        onChangeText={onChangeText}
      />
      {helperText && <Text className="mt-2 text-xs text-ink-muted">{helperText}</Text>}
    </View>
  );
};

export default FormField;
