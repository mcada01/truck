import { View, Text, ActivityIndicator } from 'react-native';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import { getBookingRequest } from "../redux/slices/bookingSlice"

const PaymentSuccess = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const bookingId = route.params?.bookingId;

  useEffect(() => {
    if (bookingId) {
      dispatch(getBookingRequest(bookingId));
    }
  }, [bookingId]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
      <Text>Confirming payment...</Text>
    </View>
  );
};

export default PaymentSuccess;
