import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from "react-redux";
import MapView, { Marker, Callout } from 'react-native-maps';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';

const HistoricDetail = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { booking } = route.params || null;
  const [formattedDate, setFormattedDate] = useState(null);
  const [formattedStartTime, setFormattedStartTime] = useState(null);
  const [formattedEndTime, setFormattedEndTime] = useState(null);
  const [durationText, setDurationText] = useState(null);

  useEffect(() => {
    if (booking) {
        const start = new Date(booking.startDate);
        const end = new Date(booking.endDate);

        const dateFormatter = new Intl.DateTimeFormat('en-US', {
          weekday: 'short',
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });

        const timeFormatter = new Intl.DateTimeFormat('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        });

        setFormattedDate(dateFormatter.format(start));
        setFormattedStartTime(timeFormatter.format(start));
        setFormattedEndTime(timeFormatter.format(end));

        const diffMs = end - start;
        const diffMins = Math.floor(diffMs / 60000);
        const hours = Math.floor(diffMins / 60);
        const minutes = diffMins % 60;

        setDurationText(`${hours}h ${minutes}m`);
    }
  }, [booking])

  return (
    <LinearGradient colors={['#f8f9fa', '#c2e0f0', '#c2e0f0']} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{booking.parking.name}</Text>

        {/* Address */}
        <View style={styles.card}>
          <View style={styles.rowItem}>
            <FontAwesomeIcon icon={faLocationDot} size={18} />
            <Text style={styles.cardText} numberOfLines={3} ellipsizeMode="tail">
              {booking.parking.location}
            </Text>
          </View>
        </View>

        {/* Cost */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Total cost</Text>
            <Text style={styles.amount}>$ {booking.totalHours * booking.parking.cost}</Text>
          </View>
        </View>

        {/* Time box */}
        <View style={styles.card}>
          <View style={styles.rowItem}>
            <Text style={styles.icon}>📅</Text>
            <Text style={styles.cardText}>{formattedDate}</Text>
          </View>

          <View style={styles.rowItem}>
            <Text style={styles.icon}>⏰</Text>
            <Text style={styles.cardText}>
              {formattedStartTime} – {formattedEndTime}
            </Text>
          </View>

          <View style={styles.rowItem}>
            <Text style={styles.icon}>⏱</Text>
            <Text style={styles.cardText}>Duration: {durationText}</Text>
          </View>
        </View>

        {/* Map */}
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: Number(booking.parking.latitude),
            longitude: Number(booking.parking.longitude),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: Number(booking.parking.latitude),
              longitude: Number(booking.parking.longitude),
            }}
          >
            <Image
              source={require("../../assets/logo.png")}
              style={{ width: 40, height: 40, resizeMode: "contain" }}
            />
          </Marker>
        </MapView>
      </View>

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-start' },
  content: {
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#ffffffcc',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },

  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  icon: {
    width: 24,
    fontSize: 16,
  },

  cardText: {
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 6,
    flex: 1,
    flexWrap: 'wrap',
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
  },

  amount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a7f37',
  },

  map: {
    width: '100%',
    height: 280,
    borderRadius: 12,
    marginTop: 10,
  },

});

export default HistoricDetail;
