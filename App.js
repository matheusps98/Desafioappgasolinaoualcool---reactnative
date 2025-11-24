import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, Modal, TouchableOpacity, Keyboard, TouchableWithoutFeedback, KeyboardAvoidingView, Platform } from 'react-native';
import React from 'react';
import Tela2 from './components/Tela2';

export default class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      alcool: '',
      gasolina: '',
      modalVisible: false,
      resultado: '',
    };
    this.abrirModal = this.abrirModal.bind(this);
    this.fecharModal = this.fecharModal.bind(this);
  }

  calcular() {
    if (this.state.alcool === '' || this.state.gasolina === '') {
      alert('Por favor, preencha ambos os campos de preço.');
      return;
    }
    const precoAlcool = parseFloat(this.state.alcool.replace(',', '.'));
    const precoGasolina = parseFloat(this.state.gasolina.replace(',', '.'));
    if (isNaN(precoAlcool) || isNaN(precoGasolina)) {
      alert('Por favor, insira valores numéricos válidos.');
      return;
    }
    const proporcao = precoAlcool / precoGasolina;
    if (proporcao < 0.7) {
      this.setState({ resultado: 'Compensa usar álcool' });
    } else {
      this.setState({ resultado: 'Compensa usar gasolina' });
    }
    this.abrirModal();
  }

  abrirModal() {
    this.setState({ modalVisible: true });
  }

  fecharModal() {
    this.setState({ modalVisible: false });
  }

  render() {
    return (
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <View style={styles.viewprincipal}>
              <Image source={require('./src/logo.png')} style={styles.logo} />
              <Text style={styles.tituloapp}>Qual melhor opção?</Text>


              <View style={styles.viewinput}>
              
              <Text style={styles.label}>Álcool (Preço por litro):</Text>
              <TextInput style={styles.input} keyboardType="numeric" placeholder='4.50' value={this.state.alcool} onChangeText={(text) => this.setState({ alcool: text })} />
              
              <Text style={styles.label}>Gasolina (Preço por litro):</Text>
              <TextInput style={styles.input} keyboardType="numeric" placeholder='6.30' value={this.state.gasolina} onChangeText={(text) => this.setState({ gasolina: text })} />

              </View>

              <TouchableOpacity style={styles.botao} onPress={this.calcular.bind(this)}>
                <Text style={styles.textobotao}>Calcular</Text>
              </TouchableOpacity>
            </View>

            <Modal animationType="slide" visible={this.state.modalVisible}>
              <Tela2 
                fecharModal={this.fecharModal} 
                resultado={this.state.resultado}
                alcool={this.state.alcool}
                gasolina={this.state.gasolina}
              />
            </Modal>

            <StatusBar style="light" />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewprincipal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  tituloapp: {
    color: '#FFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 30,
  },
  viewinput: {
    width: '100%',
    marginTop: 40,
  },
  label: {
    color: '#FFF',
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 5,
    height: 50,
    width: 350,
    marginBottom: 20,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#c21a0eff',
    borderRadius: 5,
    height: 50,
    width: 350,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  textobotao: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
