import React, { useState } from "react";
import { View, Text, Button, Alert } from "react-native";
import { Input } from '../../components';
import globalStyles from "../../constants/globalStyles";
import styles from './styles';




export default function RaizScreen({navigation}) {
    const [num1, setNum1] = useState("");
    const [total, setTotal] = useState("");

    const calcular = () => {
        const a = parseFloat(num1);

        if (isNaN(a)) {
            Alert.alert("Error", "Ingrese un numero valido");
            return;
        }

        if (a < 0) {
            Alert.alert("Error", "No se puede calcular raiz cuadrada de un numero negativo");
            return;
        }

        setTotal(Math.sqrt(a).toString());
    }

    const reset = () => {
        setNum1("");
        setTotal("");
    }

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title} >Raiz</Text>

            <Input
                label="Numero 1:"
                placeholder="a"
                type="numeric"
                value={num1}
                onChangeText={setNum1}
            />
            <Input
                label="Total:"
                placeholder="resultado"
                type="numeric"
                value={total}
                editable={false}
            />
            <View style={globalStyles.mb1}>
                <Button
                    title="Calcular"
                    onPress={calcular}
                />
            </View>
            <View style={globalStyles.mb1}>
                <Button
                    title="Reset"
                    onPress={reset}
                    color="gray"
                />
            </View>
            <Button
                title="Salir"
                onPress={ () => navigation.goBack() }
                color="red"
            />

        </View>
    );

}
