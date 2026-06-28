import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, TextInput, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext';

export default function ViewProfileScreen({ navigation }) {
const { user, setUser } = useContext(AuthContext) || {};
const [newName, setNewName] = useState(user?.name || '');
const [profileImage, setProfileImage] = useState(user?.profileImage || null);
const [hasPermission, setHasPermission] = useState(null);

const firstLetter = ((newName || user?.name || '?')[0] || '?').toUpperCase();

// Request permission to access photo library
useEffect(() => {
(async () => {
const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
setHasPermission(status === 'granted');
})();
}, []);

// Pick image from gallery
const pickImage = async () => {
if (!hasPermission) {
Alert.alert('Permission required', 'Please allow access to your photos.');
return;
}

const result = await ImagePicker.launchImageLibraryAsync({  
  mediaTypes: ImagePicker.MediaTypeOptions.Images,  
  quality: 0.7,  
});  

if (!result.canceled) {  
  const newUri = result.assets[0].uri;  
  setProfileImage(newUri);  
  // Update context so avatar updates everywhere  
  if (setUser) setUser({ ...(user || {}), profileImage: newUri, name: newName });  
}  

};

// Save name changes
const saveName = () => {
if (!newName.trim()) {
Alert.alert('Error', 'Please enter a name.');
return;
}
if (setUser) {
setUser({ ...(user || {}), name: newName.trim(), profileImage });
}
Alert.alert('Saved', 'Your profile was updated.');
};

return (
<ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
{/* Profile Header */} <View style={styles.header}> <Pressable onPress={pickImage}>
{profileImage ? (
<Image source={{ uri: profileImage }} style={styles.avatar} />
) : ( <View style={styles.avatar}> <Text style={styles.avatarText}>{firstLetter}</Text> </View>
)} </Pressable>

```
    <View style={{ marginLeft: 16, flex: 1 }}>  
      <Text style={styles.name}>{newName || 'No Name'}</Text>  
      <Text style={styles.email}>{user?.email || 'No Email'}</Text>  
    </View>  
  </View>  

  {/* Change Name */}  
  <View style={styles.infoSection}>  
    <Text style={styles.label}>Change Name</Text>  
    <TextInput  
      style={styles.input}  
      value={newName}  
      onChangeText={setNewName}  
      placeholder="Your name"  
    />  
    <Pressable style={[styles.btn, { marginTop: 8, backgroundColor:'#b6c8cb46' }]} onPress={saveName}>  
      <Text style={[styles.btnText,{color: 'black'}]}>Save Name</Text>  
    </Pressable>  
  </View>  

  

  {/* Navigation Buttons */}  
  <Pressable  
    style={[styles.btn, { backgroundColor: theme.colors.primary }]}  
    onPress={() => navigation.navigate('ChangePassword')}  
  >  
    <Text style={styles.btnText}>Change Password</Text>  
  </Pressable>  

  <Pressable  
    style={[styles.btn, { backgroundColor: theme.colors.primary, marginTop: 12 }]}  
    onPress={() => navigation.navigate('PrivacyPolicy')}  
  >  
    <Text style={styles.btnText}>Privacy Policy</Text>  
  </Pressable>  
</ScrollView>  

);
}

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: theme.colors.background },
header: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center' },
avatarText: { fontSize: 28, fontWeight: '800', color: '#fff' },
name: { fontSize: 22, fontWeight: '800', color: theme.colors.text },
email: { fontSize: 16, color: theme.colors.text + '99', marginTop: 2 },
infoSection: { marginBottom: 20 },
label: { fontSize: 16, color: theme.colors.text + '99', marginBottom: 4 },
value: { fontSize: 18, fontWeight: '600', color: theme.colors.text },
input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 12, padding: 12, fontSize: 16, backgroundColor: '#fff' },
btn: { marginTop: 16, borderRadius: 12, alignItems: 'center', padding: 14 },
btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
