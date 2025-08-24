import React, { useContext } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import globalStyles from "./styles";
import Button from "../components/Button";
import { useRouter } from "expo-router";
import { ThemeContext } from "../context/ThemeContext";

const SettingsScreen = () => {
  const { changeTheme, theme, themeStyles } = useContext(ThemeContext);
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = React.useState(theme == "dark");

  const router = useRouter();

  const handleSave = () => {
    // You can also persist the settings here if needed
    router.back();
  };

  const change = () => {
    setDarkModeEnabled((p) => !p);
    changeTheme();
  };

  const styles = StyleSheet.create({
    header: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 30,
      textAlign: "center",
      color: themeStyles.text,
    },
    settingItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 15,
    },
    settingText: {
      fontSize: 16,
      color: themeStyles.text,
    },
    saveButton: {
      marginTop: 30,
      backgroundColor: "#4CAF50",
    },
  });

  return (
    <View
      style={[
        globalStyles.container,
        { backgroundColor: themeStyles.background },
      ]}
    >
      <Text style={styles.header}>Settings</Text>

      <View style={styles.settingItem}>
        <Text style={styles.settingText}>Enable Notifications</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.settingText}>Dark Mode</Text>
        <Switch value={darkModeEnabled} onValueChange={change} />
      </View>

      <Button
        title="Save Settings"
        onPress={handleSave}
        style={styles.saveButton}
      />
    </View>
  );
};

export default SettingsScreen;
