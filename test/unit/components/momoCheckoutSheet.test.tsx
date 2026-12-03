import {expect, test} from "@jest/globals";
import {create, type ReactTestRenderer} from "react-test-renderer";
import {SafeAreaProvider, type Metrics} from "react-native-safe-area-context";
import {Modal, Text} from "react-native";
import MomoCheckoutSheet from "../../../src/components/MomoCheckoutSheet";

const metrics: Metrics = {
  insets: {top: 0, bottom: 0, left: 0, right: 0},
  frame: {x: 0, y: 0, width: 390, height: 844},
};

function mount(element: React.ReactElement): ReactTestRenderer {
  let rendered: ReactTestRenderer | undefined;
  const {act} = require("react-test-renderer");
  act(() => {
    rendered = create(<SafeAreaProvider initialMetrics={metrics}>{element}</SafeAreaProvider>);
  });
  if (!rendered) throw new Error("mount failed");
  return rendered;
}

function labels(rendered: ReactTestRenderer): string[] {
  return rendered.root
    .findAllByType(Text)
    .flatMap((node) => (typeof node.props.children === "string" ? [node.props.children] : []));
}

function unmount(rendered: ReactTestRenderer): void {
  const {act} = require("react-test-renderer");
  act(() => {
    rendered.unmount();
  });
}

test("renders the Google Play style MoMo sheet", () => {
  const rendered = mount(
    <MomoCheckoutSheet
      visible
      lang="vi"
      planName="Gói Tháng"
      amount={200000}
      onClose={() => undefined}
      onConfirm={() => undefined}
    />,
  );
  const modal = rendered.root.findByType(Modal);
  expect(modal.props.transparent).toBe(true);
  expect(modal.props.animationType).toBe("slide");
  const text = labels(rendered);
  expect(text).toContain("Google Play");
  expect(text).toContain("RoadAssist VIP");
  expect(text).toContain("Gói Tháng");
  expect(text).toContain("200.000 ₫");
  expect(text).toContain("MoMo e-wallet: •••• 5260");
  expect(text).toContain("Mua với 1 nhấn");
  unmount(rendered);
});

test("buy button calls onConfirm", () => {
  let confirmed = 0;
  const rendered = mount(
    <MomoCheckoutSheet
      visible
      lang="vi"
      planName="Gói Tháng"
      amount={200000}
      onClose={() => undefined}
      onConfirm={() => {
        confirmed += 1;
      }}
    />,
  );
  const button = rendered.root.findAll(
    (node) => node.props.accessibilityLabel === "Mua với 1 nhấn" && typeof node.props.onPress === "function",
  )[0];
  expect(button).toBeDefined();
  const {act} = require("react-test-renderer");
  act(() => {
    button.props.onPress();
  });
  expect(confirmed).toBe(1);
  unmount(rendered);
});
