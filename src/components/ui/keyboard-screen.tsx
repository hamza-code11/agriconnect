// src/components/ui/keyboard-screen.tsx
import { ReactNode } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleProp,
    ViewStyle,
} from "react-native";

type Props = {
    children: ReactNode;
    footer?: ReactNode;
    contentContainerStyle?: StyleProp<ViewStyle>;
};

export default function KeyboardScreen({
    children,
    footer,
    contentContainerStyle,
}: Props) {
    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={[{ flexGrow: 1, paddingBottom: 24 }, contentContainerStyle]}
                keyboardShouldPersistTaps="always"
                keyboardDismissMode="none"
                automaticallyAdjustKeyboardInsets
                showsVerticalScrollIndicator={false}
            >
                {children}
            </ScrollView>
            {footer}
        </KeyboardAvoidingView>
    );
}
