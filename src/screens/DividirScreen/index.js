import React, { useState } from "react";
import { View, Text, Button, Alert } from "react-native";
import { Input } from '../../components';
import globalStyles from "../../constants/globalStyles";
import styles from './styles';




export default function DividirScreen({navigation}) {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [total, setTotal] = useState("");

    const calcular = () => {
        const a = parseFloat(num1);
        const b = parseFloat(num2);

        if (isNaN(a) || isNaN(b)) {
            Alert.alert("Error", "Ingrese numeros validos");
            return;
        }

        if (b == 0) {
            Alert.alert("Error", "No se puede dividir entre 0");
            return;
        }

        setTotal(a / b);
    }

    const reset = () => {
        setNum1("");
        setNum2("");
        setTotal("");
    }

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title} >Dividir</Text>

            <Input
                label="Numero 1:"
                placeholder="a"
                type="numeric"
                value={num1}
                onChangeText={setNum1}
            />

            <Input
                label="Numero 2:"
                placeholder="a"
                type="numeric"
                value={num2}
                onChangeText={setNum2}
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
