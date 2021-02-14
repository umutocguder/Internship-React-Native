import * as React from 'react';
import { Text, View, StyleSheet,Button,Alert} from 'react-native';
export default class App extends React.Component {
state={
Ilkstatedeneme : 'konya',
Ikincideneme : 'hahaha',
Yazirengi: 'yellow',
Butonadi : 'umut'
}
Statedegistir=()=>
this.setState ({Ilkstatedeneme:'konya',Yazirengi:'red'})
_buton() {
Alert.alert('ocguder')
}
  render() {
    return (
      <View style={styles.zemin}>
      <Text> style={{backgroundcolor:this.state.Yazirengi}}{this.state.Ilkstatedeneme}</Text>
      <Text>{this.state.Ikincideneme}</Text>
      <Button onPress={this.Statedegistir} title={this.state.Butonadi}/>
      </View>
    );
  }
}

const styles = StyleSheet.create({
 zemin : {
   backgroundcolor: 'red',
   flex :1 ,
 }
});
