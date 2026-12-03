import {Image, Modal, Pressable, StyleSheet, View} from "react-native";
import {MaterialIcons} from "@expo/vector-icons";
import {StatusBar} from "expo-status-bar";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import type {Lang} from "../context/LanguageContext";
import {AppText as Text} from "./AppText";
import MomoMark from "./MomoMark";

type Props = {
  visible: boolean;
  lang: Lang;
  planName: string;
  amount: number;
  onClose: () => void;
  onConfirm: () => void;
};

const appIcon = require("../../assets/icon.png");

const copyFor = (lang: Lang) =>
  lang === "vi"
    ? {
        close: "Đóng",
        wallet: "MoMo e-wallet: •••• 5260",
        tax: "+ thuế",
        note: 'Nhấn "Mua với 1 nhấn" để hoàn tất giao dịch mua.',
        other: "Tùy chọn khác",
        buy: "Mua với 1 nhấn",
      }
    : {
        close: "Close",
        wallet: "MoMo e-wallet: •••• 5260",
        tax: "+ tax",
        note: 'Tap "Buy with 1 tap" to complete your purchase.',
        other: "Other options",
        buy: "Buy with 1 tap",
      };

export default function MomoCheckoutSheet({
  visible,
  lang,
  planName,
  amount,
  onClose,
  onConfirm,
}: Props) {
  const insets = useSafeAreaInsets();
  const copy = copyFor(lang);
  const price = `${amount.toLocaleString(lang === "vi" ? "vi-VN" : "en-US")} ${
    lang === "vi" ? "₫" : "VND"
  }`;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {visible ? <StatusBar style="light" /> : null}
      <View style={styles.root}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={copy.close}
        />
        <View
          style={[styles.sheet, {paddingBottom: Math.max(16, insets.bottom + 12)}]}
          accessibilityViewIsModal
        >
          <View style={styles.handle} />
          <Text style={styles.play}>Google Play</Text>
          <View style={styles.divider} />
          <View style={styles.appRow}>
            <Image source={appIcon} style={styles.appIcon} />
            <View style={styles.appInfo}>
              <Text style={styles.appName}>RoadAssist VIP</Text>
              <Text style={styles.planName}>{planName}</Text>
            </View>
            <View style={styles.priceCol}>
              <Text style={styles.price}>{price}</Text>
              <Text style={styles.tax}>{copy.tax}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.walletRow}>
            <MomoMark size={44} />
            <Text style={styles.walletText}>{copy.wallet}</Text>
            <MaterialIcons name="chevron-right" size={24} color="#9aa0a6" />
          </View>
          <View style={styles.divider} />
          <Text style={styles.note}>
            {copy.note}{" "}
            <Text style={styles.link} onPress={onClose}>
              {copy.other}
            </Text>
          </Text>
          <Pressable
            style={styles.buyBtn}
            onPress={onConfirm}
            accessibilityRole="button"
            accessibilityLabel={copy.buy}
          >
            <Text style={styles.buyText}>{copy.buy}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.58)",
  },
  sheet: {
    backgroundColor: "#202124",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 10,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#5f6368",
    alignSelf: "center",
    marginBottom: 14,
  },
  play: {
    color: "#e8eaed",
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 20,
    marginBottom: 12,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#3c4043",
  },
  appRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  appIcon: {
    width: 52,
    height: 52,
    borderRadius: 12,
  },
  appInfo: {
    flex: 1,
    gap: 2,
  },
  appName: {
    color: "#e8eaed",
    fontSize: 19,
    fontWeight: "bold",
  },
  planName: {
    color: "#9aa0a6",
    fontSize: 13,
  },
  priceCol: {
    alignItems: "flex-end",
    gap: 2,
  },
  price: {
    color: "#e8eaed",
    fontSize: 19,
    fontWeight: "bold",
  },
  tax: {
    color: "#9aa0a6",
    fontSize: 13,
  },
  walletRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  walletText: {
    flex: 1,
    color: "#e8eaed",
    fontSize: 16,
  },
  note: {
    color: "#bdc1c6",
    fontSize: 14,
    lineHeight: 21,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  link: {
    color: "#8ab4f8",
    fontWeight: "600",
  },
  buyBtn: {
    marginHorizontal: 16,
    marginTop: 20,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#8ab4f8",
    alignItems: "center",
    justifyContent: "center",
  },
  buyText: {
    color: "#0b1f33",
    fontSize: 16,
    fontWeight: "bold",
  },
});
