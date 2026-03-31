/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React, { useState } from 'react';
import { Text, View, StyleSheet, Button, Pressable, Modal, FlatList, Alert } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import Formulario from './src/components/Formulario'
import Paciente from './src/components/Paciente'
import InformacionPaciente from './src/components/InformacionPaciente'

// Con esta interface definimos el Paciente para que no vote error en item.id
interface PacienteType {
    id: string
    paciente: string
    propietario: string
    email: string
    telefono: string
    fecha: Date
    sintomas: string
}

function App() {

    // Hooks se colocan en la parte superior
    const [ modalVisible, setModalVisible ] = useState(false)
    const [ pacientes, setPacientes] = useState<PacienteType[]>([])
    const [ paciente, setPaciente] = useState({})
    const [ modalPaciente, setModalPaciente] = useState(false)

    const pacienteEditar = (id:string) => {
        const pacienteEditar = pacientes.filter(paciente => paciente.id === id)

        setPaciente(pacienteEditar[0])
    }

    const pacienteEliminar = (id:string) => {
        Alert.alert(
            '¿Deseas eliminar este paciente?',
            'Un paciente eliminado no se puede recuperar',
            [
                {text: 'Cancelar'},
                {text: 'Si, Eliminar', onPress: () => {
                    const pacientesActualizados = pacientes.filter(pacientesState => pacientesState.id !== id)

                    setPacientes(pacientesActualizados)
                }}
            ]
        )
    }

    const cerrarModal = () => {
        setModalVisible(false)
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <Text style={styles.titulo}>Administrador de Citas {''}
                    <Text style={styles.tituloBold}>Veterinaria</Text>
                </Text>

                {/* <Button
                    title='Nueva Cita'
                    onPress={ () => {
                        console.log('Presionaste en el botón')
                    }}
                ></Button> */}

                {/* Boton Nueva Cita */}
                <Pressable
                    onPress={ () => setModalVisible(!modalVisible) }
                    style={styles.btnNuevaCita}
                >
                    <Text
                        style={styles.btnTextoNuevaCita}
                    >Nueva Cita</Text>
                </Pressable>

                {/* Mostramos mensaje si no hay pacientes o si hay mostramos a los pacientes registrados */}
                {pacientes.length === 0 
                    ? 
                    <Text 
                        style={styles.noPacientes}
                    >No hay pacientes aún</Text> 
                    : 
                    <FlatList
                        style={styles.listado}
                        data={pacientes}
                        keyExtractor={(item) => item.id}
                        renderItem={({item}) => {

                            return(
                                <Paciente
                                    item={item}
                                    setModalVisible={setModalVisible}
                                    setPaciente={setPaciente}
                                    pacienteEditar={pacienteEditar}
                                    pacienteEliminar={pacienteEliminar}
                                    setModalPaciente={setModalPaciente}
                                />
                            )
                        }}
                    />
                }

                {/* Llamamos al componente formulario y le pasamos el prop modalVisible*/}
                {modalVisible && (
                    <Formulario
                        modalVisible={modalVisible}
                        cerrarModal={cerrarModal}
                        pacientes={pacientes}
                        setPacientes={setPacientes}
                        paciente={paciente}
                        setPaciente={setPaciente}
                    />
                )}

                <Modal
                    visible={modalPaciente}
                    animationType='fade'
                >
                    <InformacionPaciente
                        paciente={paciente}
                        setPaciente={setPaciente}
                        setModalPaciente={setModalPaciente}
                    />
                </Modal>

            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F3F4F6',
        flex: 1
    },
    titulo: {
        textAlign: 'center',
        fontSize: 30,
        color: '#374151',
        fontWeight: '600',
    },
    tituloBold: {
        fontWeight: '900',
        color: '#6D28D9',
    },
    btnNuevaCita: {
        backgroundColor: '#6D28D9',
        padding: 15,
        marginTop: 30,
        marginHorizontal: 20,
        borderRadius: 10,
    },
    btnTextoNuevaCita: {
        textAlign: 'center',
        color: '#FFF',
        fontSize: 18,
        fontWeight: 900,
        textTransform: 'uppercase',
    },
    noPacientes: {
        marginTop: 40,
        textAlign: 'center',
        fontSize: 24,
        fontWeight: '600',
    },
    listado: {
        marginTop: 50,
        marginHorizontal: 30,
    },
})

export default App;
