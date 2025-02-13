import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import AlertItem from './AlertItem.tsx';

function AlertList() {
  const alerts = useSelector((state: any) => state.alert.alerts);

  return (
    <View style={styles.container}>
      {alerts.map((alert: any) => (
        <AlertItem
          key={alert.id}
          type={alert.type}
          title={alert.title}
          message={alert.message}
          timeout={alert.timeout}
          id={alert.id}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    alignItems: 'center',
    transform: [{ translateY: -50 }],
    zIndex: 1000,
  },
});


export default AlertList;
