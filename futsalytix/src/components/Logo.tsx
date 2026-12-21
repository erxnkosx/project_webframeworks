import { Image } from "react-native";

const Logo = () => {
  return (
    <Image
      source={require("../../assets/images/futsalytix-logo.png")}
      className="h-[50px] w-[217px] self-center"
      resizeMode="contain"
    />
  );
};

export default Logo;
