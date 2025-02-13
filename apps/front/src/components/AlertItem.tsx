import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Snackbar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useDispatch } from 'react-redux';
import { removeAlert } from '../redux/slices/alertSlice.ts';

interface AlertItemProps {
  type: 'success' | 'danger' | 'info' | 'warning';
  message: string;
  timeout: number;
  id: number;
  title: string;
}

function AlertItem({ type, message, timeout, id, title }: AlertItemProps) {
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      dispatch(removeAlert(id));
    }, timeout);

    return () => clearTimeout(timer);
  }, [dispatch, id, timeout]);

  const handleClose = () => {
    setVisible(false);
    dispatch(removeAlert(id));
  };

  const IconName = {
    success: "check-circle",
    danger: "error",
    info: "info",
    warning: "warning"
  }[type];

  return (
    <Snackbar
      visible={visible}
      onDismiss={handleClose}
      duration={timeout}
      style={styles[type]}
    >
      <View style={styles.content}>
        <Icon name={IconName} size={20} color="white" />
        <Text style={styles.bold}>{title}</Text>
        <Text style={styles.text}>{message}</Text>
      </View>
    </Snackbar>
  );
}

const styles = StyleSheet.create({
  success: { backgroundColor: 'green' },
  danger: { backgroundColor: 'red' },
  info: { backgroundColor: 'blue' },
  warning: { backgroundColor: 'orange' },
  content: { flexDirection: 'column', alignItems: 'center' },
  text: { color: 'white', marginLeft: 10 },
  bold: { fontWeight: 'bold' }
});

export default AlertItem;
