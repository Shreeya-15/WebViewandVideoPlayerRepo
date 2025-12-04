import * as Notifications from 'expo-notifications';
import { useEffect, useRef } from 'react';
import { Button, Platform, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
  // Set the notification handler
 

export default function WebViewScreen() {
  const webViewRef= useRef(null);

  useEffect(()=>{
const configureNotifications = async () => {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') {
      await Notifications.requestPermissionsAsync();
    }
  };
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
  configureNotifications();
  },[]);
  const scheduleLocalNotification = async (title,body,delay) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: title,
        body: body,
      },
      trigger: {
        seconds: delay,
      },
    });
  };

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri: 'https://www.example.com' }} 
        style={styles.webview}
      />
      <View style={styles.buttonContainer}>
        <Button
          color="#12E193"
          title="Trigger Notification (2s)"
          onPress={() => scheduleLocalNotification("Notification 1", "This notification was triggered after a 2-second delay.", 2)}
        />
        <Button
          color="#12E193"
          title="Trigger Notification (5s)"
          onPress={() => scheduleLocalNotification("Notification 2", "This notification was triggered after a 5-second delay.", 5)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 25 : 0, // For status bar 
  },
  webview: {
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
});