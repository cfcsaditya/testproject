import {
  Button,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';

const App = () => {
  /*const [name, setName] = React.useState('');
  const [email, setEmail];*/

  return (
    <SafeAreaView style={styles.parentContainer}>
      <StatusBar barStyle="dark-content" />
      {/* header */}
      <View style={styles.topper}>
        <TouchableOpacity style={styles.touch}>
          <Image
            style={{ width: 9.5, height: 19 }}
            source={require('./assets/images/Vector 3.png')}
          />
        </TouchableOpacity>
        <Text style={styles.header}>Checkout</Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* <Text
            style={{
              textAlign: 'center',
              fontSize: 18,
              fontWeight: 600,
              fontStyle: 'semibold',
              fontFamily: 'Montserrat',
            }}
          >
            Checkout
          </Text> */}
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
            marginTop: 10,
            paddingBottom: 30,
          }}
        >
          <Image
            style={{
              width: 103,
              height: 98,
            }}
            source={require('./assets/images/profile.png')}
            resizeMode="contain"
          />
        </View>

        <View style={styles.subcontainer}>
          <Text style={styles.subtext}>Personal Details</Text>
          <View style={styles.subview}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                fontStyle: 'regular',
              }}
            >
              Email Address
            </Text>
            <TextInput
              style={styles.textinput}
              placeholder="Enter your email"
              placeholderTextColor={'rgba(0,0,0,0.3)'}
            />
            <Text style={{ fontSize: 12, fontWeight: '400' }}>Password</Text>
            <TextInput style={styles.textinputs} placeholder="********" />
          </View>
        </View>
        <Pressable style={{ paddingHorizontal: 10, paddingBottom: 10 }}>
          <Text
            style={{
              color: '#f83758',
              fontSize: 12,
              textAlign: 'right',
              textDecorationLine: 'underline',
            }}
          >
            Change Password
          </Text>
        </Pressable>
        <View style={styles.subcontainers}>
          <Text style={styles.subtext}>Business Address Details</Text>
          <View style={styles.subview}>
            <Text style={{ fontSize: 12, fontWeight: '400' }}>Pincode</Text>
            <TextInput
              style={styles.textinput}
              placeholder="450116"
              placeholderTextColor={'rgba(0,0,0,0.3)'}
            />
            <Text style={{ fontSize: 12, fontWeight: '400' }}>Address</Text>
            <TextInput
              style={styles.textinput}
              placeholder="216 St Paul's Rd"
              placeholderTextColor={'rgba(0,0,0,0.3)'}
            />
            <Text style={{ fontSize: 12, fontWeight: '400 ' }}>City</Text>
            <TextInput
              style={styles.textinput}
              placeholder="London"
              placeholderTextColor={'rgba(0,0,0,0.3)'}
            />
            <Text style={{ fontSize: 12, fontWeight: '400' }}>Country</Text>
            <TextInput
              style={styles.textinput}
              placeholder="United Kingdom"
              placeholderTextColor={'rgba(0,0,0,0.3)'}
            />
          </View>
        </View>
        <View style={styles.subcontainer}>
          <Text style={styles.subtext}>Bank Account Details</Text>
          <View style={styles.subview}>
            <Text style={{ fontSize: 12, fontWeight: '400' }}>
              Bank Account Number
            </Text>
            <TextInput
              style={styles.textinput}
              placeholder="204356XXXXX"
              placeholderTextColor={'rgba(0,0,0,0.3)'}
            />
            <Text style={{ fontSize: 12, fontWeight: '400 ' }}>
              Account Holder's Name
            </Text>
            <TextInput
              style={styles.textinput}
              placeholder="Abhraj Sisodiya"
              placeholderTextColor={'rgba(0,0,0,0.3)'}
            />
            <Text style={{ fontSize: 12, fontWeight: '400' }}>IFSC Code</Text>
            <TextInput
              style={styles.textinput}
              placeholder="SBIN000248"
              placeholderTextColor={'rgba(0,0,0,0.3)'}
            />
          </View>
        </View>
      </ScrollView>
      <View style={styles.bottomBtnCont}>
        <TouchableOpacity style={styles.bottomBtn}>
          <Text
            style={{
              color: 'white',
              textAlign: 'center',
              fontSize: 20,
              fontWeight: '600',
            }}
          >
            Save
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    paddingVertical: 16,
  },

  subcontainer: {
    paddingHorizontal: 30,

    marginBottom: 30,
  },
  subcontainers: {
    paddingTop: 10,
    marginTop: 10,
    paddingHorizontal: 30,

    marginBottom: 30,
  },
  button: {
    backgroundColor: 'pink',
    padding: 20,
    borderRadius: 10,
    color: 'white',
    width: 327,
    height: 52,

    marginBottom: 10,
  },
  textinput: {
    borderWidth: 1,
    borderColor: '#C8C8C8',
    borderRadius: 8,
    padding: 10,
    width: 370,
    height: 48,
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 10,
  },
  subtext: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  subview: {
    gap: 10,

    paddingTop: 20,
  },
  bottomBtn: {
    backgroundColor: '#f83758',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: 360,
    height: 52,
  },

  textinputs: {
    borderWidth: 1,
    borderColor: '#C8C8C8',
    borderRadius: 8,
    padding: 10,
    width: 370,
    height: 48,
    fontWeight: '600',
    fontSize: 14,
  },

  bottomBtnCont: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    height: 70,
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingTop: 8,
    backgroundColor: 'white',
  },
  header: {
    fontWeight: 600,
    fontSize: 18,
  },
  topper: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    paddingBottom: 20,
    paddingTop: 10,
  },
  touch: {
    left: 20,
    position: 'absolute',
  },
});
