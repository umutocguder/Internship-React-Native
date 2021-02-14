import * as React from 'react';
import { Text, View, StyleSheet,ScrollView,Image } from 'react-native';
import { Constants } from 'expo';
import AssetExample from './components/AssetExample';
import { Card } from 'react-native-elements'; 
export default class App extends React.Component {
  render() {
    return (
      <ScrollView>
      <View style={Ana.AnaZemin}>
        <Text style={Ana.Baslik}>UMUT</Text>
        <Text style={Ana.Yazi}>hope</Text>
        <Image style={Ana.FotoSitil} 
        source= {{uri:'https://im.haberturk.com/2018/10/18/ver1539850587/2183026_810x458.jpg'}}
        />
      </View>
      </ScrollView>
    );
  }
}
const Ana = StyleSheet.create({
  
  AnaZemin: {
    flex: 1,
    backgroundColor: 'red',
  },

  Yazi: {
    margin: 24,
    fontSize: 18,
    textAlign: 'center',
    color: 'black',
  },

  Baslik:{
    margin: 24,
    fontSize: 25,
    color: 'black',
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor : 'white',
  },

  FotoSitil:{
    margin: 78,
  width :200,
   textAlign: 'center',
  height : 200,
  },

});
