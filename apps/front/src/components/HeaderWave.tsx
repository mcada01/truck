import React from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'

interface HeaderWaveProps {
  title: string;
  handleOnClick: () => void;
  buttonText?: string | null;
  buttonCloseIcon?: boolean | false;
  waveColor?: string | '#0064ff';
}

function HeaderWave({ title, handleOnClick, buttonText, buttonCloseIcon, waveColor }: HeaderWaveProps) {

  return (
    <View style={styles.curveContainer}>
      <Svg pointerEvents="none" height="100" width="100%" viewBox="0 0 1440 320" style={styles.curve}>
          <Path
              fill={waveColor}
              d="M0,256L60,266.7C120,277,240,299,360,272C480,245,600,171,720,149.3C840,128,960,160,1080,192C1200,224,1320,256,1380,272L1440,288L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          />
      </Svg>
      <View style={styles.header}>
          <Text style={styles.headerText}>{title}</Text>
          <TouchableOpacity onPress={handleOnClick} style={styles.button}>
              {buttonText && <Text style={styles.buttonText}>{buttonText}</Text>}
              {buttonCloseIcon && <FontAwesomeIcon icon={faCircleXmark} size={24} color="white" />}
          </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  curveContainer: {
      position: "absolute",
      top: 10,
      left: 0,
      width: "100%",
  },
  curve: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
  },
  header: {
      width: '100%',
      flexDirection: "row",
      paddingHorizontal: 20,
      justifyContent: "space-between",
      position: "absolute",
      top: 25,
      right: 0,
      zIndex: 2000,
  },
  headerText: {
      color: 'white',
      fontSize: 16,
      fontWeight: '600',
  },
  button: { padding: 5, borderRadius: 8, width: 'auto' },
  buttonText: { color: 'white', fontSize: 12, fontWeight: '500' }
});

export default HeaderWave;
