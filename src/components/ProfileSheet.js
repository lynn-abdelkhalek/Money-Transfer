import React, { useContext } from 'react';
import { View, Text, StyleSheet, Modal, Pressable } from 'react-native';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext';

export default function ProfileSheet({ visible, onClose, navigation }) {
  const { user } = useContext(AuthContext);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>

          {/* HEADER AREA */}
          <View style={styles.header}>

              {/* Name + Email */}
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name}>{user?.name || ''}</Text>
                <Text style={styles.email}>{user?.email || ''}</Text>
              </View>

              {/* Close button */}
              <Pressable onPress={onClose} style={styles.closeBtn}>
                <Text style={styles.closeText}>✕</Text>
              </Pressable>

          </View>
        


        <Pressable
          style={[styles.btn, styles.changeBtn,styles.leftBtn]} 
          onPress={() => {
            onClose();
            navigation.navigate('ViewProfile'); // this is the name you'll register later
          }}
        >
          <Text style={[styles.btnText, styles.changeBtnText]}>👤 View Profile</Text>
        </Pressable>


        <Pressable
          style={[styles.btn, styles.changeBtn,styles.leftBtn]} 
          onPress={() => {
            onClose();
            navigation.navigate('ChangePassword');
          }}
        >
          <Text style={[styles.btnText, styles.changeBtnText]}>🔒 Change Password</Text>
        </Pressable>


          <Pressable
            style={[styles.btn, styles.changeBtn,styles.leftBtn]} 
            onPress={() => {
              onClose();
              navigation.navigate('PrivacyPolicy'); // use registered screen name
            }}
          >
            <Text style={[styles.btnText, styles.changeBtnText]}>✅ Privacy Policy</Text>
          </Pressable>

           <Pressable
            style={[styles.btn, styles.changeBtn,styles.leftBtn]} 
            onPress={() => {
              onClose();
              navigation.navigate('Terms'); 
            }}
          >
            <Text style={[styles.btnText, styles.changeBtnText]}>📄 Terms of service</Text>
          </Pressable>

        <Pressable
          style={styles.btn}
          onPress={() => {
            onClose();
            navigation.navigate('Support');
          }}
        >
          <Text style={styles.btnText}>Go to Support</Text>
        </Pressable>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: theme.colors.card,
    padding: 20,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  /* HEADER */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  name: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.text,
  },
  email: {
    fontSize: 15,
    color: theme.colors.text + '99', // softer color
    marginTop: 2,
  },

  closeBtn: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
  },
  closeText: {
    color: '#fff',
    fontSize: 16,
  },

  accountType: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },

  btn: {
    marginTop: 20,
    backgroundColor: theme.colors.primary,
    borderRadius: 15,
    alignItems: 'center',
    padding: 12,
  },

  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  avatar: {
  width: 40,
  height: 40,
  borderRadius: 40,            // half of width/height
  backgroundColor: theme.colors.primary, // fully visible
  alignItems: 'center',
  justifyContent: 'center',
},

avatarText: {
  fontSize: 20,
  fontWeight: '700',
  color: '#fff',               // white for contrast
},
changeBtn: {
  backgroundColor: '#b6c8cb46', 
},
changeBtnText: {
  color: 'black', 
},
leftBtn: {
  alignItems: 'flex-start',   // aligns children to the left
  paddingHorizontal: 16,      // optional: add some padding
},

leftBtnText: {
  textAlign: 'left',
},



});
