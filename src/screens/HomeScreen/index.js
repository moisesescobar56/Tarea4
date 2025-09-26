import React, { useState } from "react";
import { View, Text, Button, Alert } from "react-native";
import { Input } from '../../components';
import globalStyles from "../../constants/globalStyles";
import styles from './styles';




export default function HomeScreen({ navigation }) {

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title} >Inicio</Text>

            <View style={globalStyles.mb1}>
                <Button
                    title="Ir a Multiplicar"
                    onPress={() => navigation.navigate("Multiplicar")}
                />
            </View>

            <View style={globalStyles.mb1}>
                <Button
                    title="Ir a Dividir"
                    onPress={() => navigation.navigate("Dividir")}
                />
            </View>
            <View style={globalStyles.mb1}>
                <Button
                    title="Ir a Raiz"
                    onPress={() => navigation.navigate("Raiz")}
                />
            </View>

        </View>
    );

}
