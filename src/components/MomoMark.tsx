import {StyleSheet, View} from "react-native";
import {AppText as Text} from "./AppText";

export default function MomoMark({size = 44}: {size?: number}) {
  const fontSize = Math.max(9, Math.round(size * 0.28));
  return (
    <View
      style={[
        styles.mark,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.22),
        },
      ]}
    >
      <Text style={[styles.word, {fontSize, lineHeight: fontSize * 0.92}]}>mo</Text>
      <Text style={[styles.word, {fontSize, lineHeight: fontSize * 0.92}]}>mo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    backgroundColor: "#a50064",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  word: {
    color: "#ffffff",
    fontWeight: "bold",
    letterSpacing: -0.4,
    textAlign: "center",
  },
});
