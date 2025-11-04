import React from 'react';
import { View, StyleSheet, Modal, Text, ScrollView, TouchableOpacity } from 'react-native';

function ModalTerms({ showTermsModal, setShowTermsModal }) {
    return (
        <Modal
          animationType="slide"
          transparent={true}
          visible={showTermsModal}
          onRequestClose={() => setShowTermsModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Terms & Conditions</Text>

              <ScrollView style={styles.modalScroll}>
                <Text style={styles.modalText}>
                  Welcome to our app. By creating an account, you agree to the following Terms & Conditions:
                  {'\n\n'}• You must be at least 18 years old.
                  {'\n'}• You agree to provide accurate and up-to-date information.
                  {'\n'}• You accept our Privacy Policy and data usage terms.
                  {'\n'}• The company is not responsible for any unauthorized access to your account.
                  {'\n\n'}Please read these terms carefully before proceeding.
                </Text>
              </ScrollView>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowTermsModal(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
  modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.6)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
  },
  modalContent: {
      backgroundColor: 'white',
      borderRadius: 10,
      padding: 20,
      width: '90%',
      maxHeight: '80%',
  },
  modalTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 15,
      textAlign: 'center',
  },
  modalScroll: {
      marginBottom: 20,
  },
  modalText: {
      fontSize: 15,
      lineHeight: 22,
      color: '#333',
  },
  closeButton: {
      backgroundColor: '#0064ff',
      paddingVertical: 10,
      borderRadius: 8,
      alignItems: 'center',
  },
  closeButtonText: {
      color: 'white',
      fontWeight: 'bold',
  },
});

export default ModalTerms;
