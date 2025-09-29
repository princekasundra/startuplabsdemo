/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useState } from 'react';
import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, useColorScheme, View, TextInput, FlatList } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';


function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const aviationData = [
    {
      id: "1",
      name: "BK Aircraft",
      address: "503 McKeever Rd, Rosharon, TX 77583",
      rating: 4,
      services: ["Oil Change", "Flat Repair", "IFR", "GPS Update", "Squawk Estimate"],
      image: "https://via.placeholder.com/150/aircraft1.jpg",
    },
    {
      id: "2",
      name: "Sparrow Hawk",
      address: "2800 N Terminal Rd, Houston TX 77032",
      rating: 4,
      services: ["Oil Change", "Service", "IFR", "GPS Update", "Squawk Estimate"],
      image: "https://via.placeholder.com/150/aircraft2.jpg",
    },
    {
      id: "3",
      name: "Sparrow Hawk",
      address: "2800 N Terminal Rd, Houston TX 77032",
      rating: 4,
      services: ["Oil Change", "Service", "IFR", "GPS Update", "Squawk Estimate"],
      image: "https://via.placeholder.com/150/aircraft3.jpg",
    },
    {
      id: "4",
      name: "Houston Aviation",
      address: "12888 S Highway 6 Ste 113 SugarLand, TX 77478",
      rating: 4,
      services: ["Oil Change", "Service", "IFR", "GPS Update", "Squawk Estimate"],
      image: "https://via.placeholder.com/150/aircraft4.jpg",
    },
    {
      id: "5",
      name: "BK Aircraft",
      address: "503 McKeever Rd, Rosharon, TX 77583",
      rating: 4,
      services: ["Oil Change", "Flat Repair", "IFR", "GPS Update", "Squawk Estimate"],
      image: "https://via.placeholder.com/150/aircraft1.jpg",
    },
    {
      id: "6",
      name: "Sparrow Hawk",
      address: "2800 N Terminal Rd, Houston TX 77032",
      rating: 4,
      services: ["Oil Change", "Service", "IFR", "GPS Update", "Squawk Estimate"],
      image: "https://via.placeholder.com/150/aircraft2.jpg",
    },
    {
      id: "7",
      name: "Sparrow Hawk",
      address: "2800 N Terminal Rd, Houston TX 77032",
      rating: 4,
      services: ["Oil Change", "Service", "IFR", "GPS Update", "Squawk Estimate"],
      image: "https://via.placeholder.com/150/aircraft3.jpg",
    },
    {
      id: "8",
      name: "Houston Aviation",
      address: "12888 S Highway 6 Ste 113 SugarLand, TX 77478",
      rating: 4,
      services: ["Oil Change", "Service", "IFR", "GPS Update", "Squawk Estimate"],
      image: "https://via.placeholder.com/150/aircraft4.jpg",
    },
  ];

  const [service, setService] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");

  const renderItem = ({ item }) => (
    <View style={{ width: '45%',borderRadius: 16, borderTopLeftRadius: 16, borderTopEndRadius: 16, borderBottomStartRadius: 16, borderBottomEndRadius: 16, marginLeft: "5%" ,overflow:'hidden', shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,borderWidth:0.5,marginTop:8}}>
      <Image
        style={{ height: '30%', width: "100%", borderRadius: 16 }}
        source={require('./src/asset/Maintain.png')}
      />
      <Text style={{ marginLeft: 8, marginTop: 4, fontWeight: 'bold', color: '#03045E', fontSize: 14 }}>{item.name}</Text>
      <View style={{
        width: "100%", flexDirection: 'row'
      }}>
        <Image
          style={{ marginLeft: 8,marginTop:4 }}
          source={require('./src/asset/location.png')}
        />
        <Text style={{color:"#676767",fontSize:12,}} numberOfLines={2}>{item.address}</Text>
      </View>
      {/* DUE TO LACK OF TIME ONLY PRINTING STAR VALUE */}
        <Text style={{color:"#000000",fontSize:12,marginLeft:16}} numberOfLines={2}>{item.rating}</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap'}}>
{item.services.map((service, index) => (
  <View style={{backgroundColor:"#c4f5ff",marginRight:4,marginTop:4,marginLeft:8}}>

            <Text key={index} style={{color:"#00B4D8",fontSize:10}}>
               {service}
            </Text>
            </View>
          ))}
       </View>
       
    </View>
  );
  return (
    <SafeAreaProvider>
       <SafeAreaView style={{flex:1}}>
      <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
        {/* HEADER VIEW */}
        <View style={{ height: "25%", width: "100%", backgroundColor: "#03045E", alignItems: "center", borderWidth: 1, borderBottomLeftRadius: "40%", borderBottomRightRadius: "40%" }}>
          <View style={{ height: "20%", width: "100%", alignItems: "center", borderRadius: 20, marginTop: 24, flexDirection: "row" }}>
            <View style={{ height: 24, width: 24, marginLeft: 8, }}>
              <Image
                style={{ height: 24, width: 24 }}
                source={require('./src/asset/menu.png')}
              />
            </View>
            <View style={{ width: "80%", alignItems: "center", marginLeft: 0, justifyContent: "center", }}>
              <Text style={{ fontSize: 17, fontWeight: 'bold', color: "#FFFFFF" }}>Dashboard</Text>
            </View>
            <View style={{ width: "10%", alignItems: "center", marginLeft: 0, justifyContent: "center", }}>
              <Image
                style={{ height: 24, width: 24 }}
                source={require('./src/asset/bell.png')}
              />
            </View>

          </View>

          <View style={{ height: 50, width: "90%", alignItems: "center", borderRadius: 20, marginTop: 8, justifyContent: "center", borderWidth: 1, flexDirection: 'row' }}  >
            <View style={{ height: "90%", width: "85%", alignItems: "center", borderRadius: 15, marginLeft: 8, borderWidth: 1, backgroundColor: "#FFFFFF", flexDirection: 'row', }}>
              <TextInput
                style={{ height: "100%", width: "90%", borderRadius: 15, paddingLeft: 8 }}
                value={service}
                placeholder="Search for service here"
                onChangeText={(text) => {
                  setService(text);
                }}
              >

              </TextInput>
              <Image
                style={{ height: 32, width: 32 }}
                source={require('./src/asset/search.png')}
              />

            </View>
            <TouchableOpacity style={{ height: 40, width: "10%", alignItems: "center", justifyContent: "center", borderRadius: 15, marginLeft: 8, borderWidth: 1, backgroundColor: "#FFFFFF" }}>
              <Image
                style={{}}
                source={require('./src/asset/filter.png')}
              />
            </TouchableOpacity>
          </View>

          <View style={{ height: 50, width: "90%", alignItems: "center", borderRadius: 20, marginTop: 8, justifyContent: "center", borderWidth: 1, flexDirection: 'row' }}  >
            <View style={{ height: "90%", width: "45%", alignItems: "center", borderRadius: 15, borderWidth: 1, backgroundColor: "#FFFFFF", flexDirection: 'row', }}>
              <Image
                style={{ marginLeft: 4 }}
                source={require('./src/asset/city.png')}
              />
              <TextInput
                style={{ height: "100%", width: "90%", borderRadius: 15, paddingLeft: 8 }}
                value={city}
                placeholder="city"
                onChangeText={(text) => {
                  setCity(text);
                }}
              >

              </TextInput>
            </View>
            <View style={{ height: "90%", width: "45%", alignItems: "center", borderRadius: 15, marginLeft: 8, borderWidth: 1, backgroundColor: "#FFFFFF", flexDirection: 'row', }}>
              <Image
                style={{ marginLeft: 4 }}
                source={require('./src/asset/zip.png')}
              />
              <TextInput
                style={{ height: "100%", width: "90%", borderRadius: 15, paddingLeft: 8 }}
                value={zip}
                placeholder="zip"
                onChangeText={(text) => {
                  setZip(text);
                }}
              >

              </TextInput>
            </View>
          </View>
        </View>

        {/* MIDDLE VIEW
         */}
        <View style={{ marginTop: 16, marginLeft: 24, marginRight: 16 }}>
          <Text style={{ fontSize: 15, color: '#000000', fontWeight: 'bold' }}>Quick Search</Text>
          <View style={{ height: 70, width: "100%", flexDirection: 'row', paddingTop: 8 }}>
            <TouchableOpacity style={{ width: "20%" }} >
              <Image
                style={{}}
                source={require('./src/asset/Maintain.png')}
              />
            </TouchableOpacity>
            <TouchableOpacity style={{ width: "20%", marginLeft: "7%" }} >
              <Image
                style={{}}
                source={require('./src/asset/repair.png')}
              />
            </TouchableOpacity>
            <TouchableOpacity style={{ width: "20%", marginLeft: "7%" }} >
              <Image
                style={{}}
                source={require('./src/asset/aog.png')}
              />
            </TouchableOpacity>
            <TouchableOpacity style={{ width: "20%", marginLeft: "7%" }} >
              <Image
                style={{}}
                source={require('./src/asset/inspect.png')}
              />
            </TouchableOpacity>
          </View>

        </View>

        {/* SHOPPING LIST SECTION */}
        <View style={{ marginTop: 16, marginLeft: 24, marginRight: 16,flex:1 }}>
          <View style={{ width: '100%', marginTop: 8, flexDirection: 'row' }}>
            <Text style={{ fontSize: 15, color: '#000000', fontWeight: 'bold', width: "80%" }}>Shops Listing</Text>
            <TouchableOpacity style={{ width: '20%', height: '100%' }}>
              <Text style={{ fontSize: 15, color: '#00B4D8', fontWeight: 'bold', width: "80%" }}>View All</Text>
            </TouchableOpacity>
          </View>

          {/* SEVICE SECTION */}
          <View style={{flex:1}}>
          <FlatList
            data={aviationData}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            numColumns={2} 
            style={{}}
            // This is the key prop for two columns
          // Optional: for styling the row of columns
          />
          </View>
        </View>

      </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
