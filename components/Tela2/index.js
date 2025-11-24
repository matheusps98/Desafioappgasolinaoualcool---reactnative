import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, Image } from "react-native";

export default class Tela2 extends React.Component {
  render() {
    return (
        // Modal content goes here
        <View style={styles.modalContainer}>
            <Image source={require('../../src/gas.png')} style={styles.gas} />
            <Text style={styles.titulomodal}>{this.props.resultado}</Text>

            <Text style={styles.titulomodal2}>Com os preços:</Text>
            <Text style={styles.texto}>Álcool: {this.props.alcool}</Text>
            <Text style={styles.texto}>Gasolina: {this.props.gasolina}</Text>

            <TouchableOpacity style={styles.botao} onPress={this.props.fecharModal}>
                <Text style={styles.textobotao}>Calcular Novamente</Text>
            </TouchableOpacity>
        </View>
    );
  }
}

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#333',
    },
    gas: {
        width: 200,
        height: 200,
        marginBottom: 30,
    },
    botao: {
        marginTop: 20,
        padding: 10,
        borderColor: '#cb0000ff',
        borderWidth: 2,
        borderRadius: 5,
        width: 250,
        alignItems: 'center',
    },
    titulomodal: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#1bcb00ff',
        marginBottom: 20,
    },
    titulomodal2: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 10,
    },
    texto: {
        color: '#FFF',
        fontSize: 16,
        margin: 5,
    },
    textobotao: {
        color: '#cb0000ff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export { Tela2 };