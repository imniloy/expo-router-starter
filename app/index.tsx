import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
    return (
        <SafeAreaView
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
            <Text
                style={{
                    fontSize: 24,
                    marginBottom: 20,
                }}
            >
                Hello Home Page
            </Text>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({});

export default Index;
