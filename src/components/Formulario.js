import React, { useState, useEffect } from 'react';

import { Text, Modal, StyleSheet, TextInput, View, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import DatePicker from 'react-native-date-picker';

const Formulario = ( { 
    modalVisible, 
    cerrarModal,
    pacientes, 
    setPacientes, 
    paciente: pacienteObj, 
    setPaciente: setPacienteApp } 
) => {

    const [ id, setId ] = useState('')
    const [ paciente, setPaciente ] = useState('')
    const [ propietario, setPropietario ] = useState('')
    const [ email, setEmail ] = useState('')
    const [ telefono, setTelefono ] = useState('')
    const [ fecha, setFecha ] = useState(new Date())
    const [ sintomas, setSintomas ] = useState('')
    const [ open, setOpen] = useState(false)

    useEffect(() => {
        if(Object.keys(pacienteObj).length > 0) {
            setId(pacienteObj.id)
            setPaciente(pacienteObj.paciente)
            setPropietario(pacienteObj.propietario)
            setEmail(pacienteObj.email)
            setTelefono(pacienteObj.telefono)
            setFecha(pacienteObj.fecha)
            setSintomas(pacienteObj.sintomas)
        }
    }, [pacienteObj])

    const handleCita = () => {

        // Validar 
        if([paciente, propietario, email, fecha, sintomas].includes('')) {
            Alert.alert(
                'Error',
                'Todos los campos son obligatorios'
            )
            
            return
        }

        // Revisar si es un registro nuevo o edicion
        // Cargamos los valores en un objeto
        const nuevoPaciente = {
            paciente,
            propietario,
            email,
            telefono,
            fecha,
            sintomas,
        }

        if(id) {
            // Editando
            nuevoPaciente.id = id

            const pacientesActualizados = pacientes.map(
                pacienteState => pacienteState.id === nuevoPaciente.id ? nuevoPaciente : pacienteState
            )

            setPacientes(pacientesActualizados)
            setPacienteApp({})

        } else {
            // Nuevo Registro
            nuevoPaciente.id = Date.now()

            // Guardamos el nuevo paciente en el arreglo que ya tiene pacientes
            setPacientes([...pacientes, nuevoPaciente])
        }
        
        // Cerramos el modal del formulario para no volver a llenar
        cerrarModal()

        // Reseteamos los valores del formulario para ingresar nuevos valores al abrir el nuevo modal
        setId('')
        setPaciente('')
        setPropietario('')
        setEmail('')
        setTelefono('')
        setFecha(new Date())
        setSintomas('')
    }

    return (
        <Modal
            animationType="slide"
            visible={ modalVisible }
        >
            <SafeAreaView style={styles.contenido}>
                <ScrollView>

                    {/* Titulo */}
                    
                    <Text
                        style={styles.titulo}
                    >{pacienteObj.id ? 'Editar' : 'Nueva'} {''}
                        <Text
                            style={styles.tituloBold}
                        >Cita</Text>
                    </Text>

                    {/* Boton Cerrar o Boton Cancelar */}
                    <Pressable
                        style={styles.btnCandelar}
                        onLongPress={ () => {
                            cerrarModal()

                            setPacienteApp({})

                            setId('')
                            setPaciente('')
                            setPropietario('')
                            setEmail('')
                            setTelefono('')
                            setFecha(new Date())
                            setSintomas('')
                        }}
                    >
                        <Text style={styles.btnCandelarTexto}>X Cancelar</Text>
                    </Pressable>

                    {/* Campo Nombre */}
                    <View style={styles.campo}>
                        <Text style={styles.label}>Nombre Paciente</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='Nombre Paciente'
                            placeholderTextColor={'#666'}
                            value={ paciente }
                            onChangeText={ setPaciente }
                        />
                    </View>

                    {/* Campo Propietario */}
                    <View style={styles.campo}>
                        <Text style={styles.label}>Nombre Propietario</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='Nombre Propietario'
                            placeholderTextColor={'#666'}
                            value={ propietario }
                            onChangeText={ setPropietario }
                        />
                    </View>

                    {/* Campo Email */}
                    <View style={styles.campo}>
                        <Text style={styles.label}>Email Propietario</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='Email Propietario'
                            placeholderTextColor={'#666'}
                            keyboardType='email-address'
                            value={ email }
                            onChangeText={ setEmail }
                        />
                    </View>

                    {/* Campo Teléfono */}
                    <View style={styles.campo}>
                        <Text style={styles.label}>Teléfono Propietario</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='Teléfono Propietario'
                            placeholderTextColor={'#666'}
                            keyboardType='number-pad'
                            value={ telefono }
                            onChangeText={ setTelefono }
                            maxLength={9}
                        />
                    </View>

                    {/* Campo Fecha */}
                    <View style={styles.campo}>
                        <Text style={styles.label}>Fecha Alta</Text>
                        <Pressable
                            style={styles.fechaContenedor}
                            onPress={() => setOpen(true)}
                        >
                            <Text style={{ color: '#666', padding: 15 }}>
                                {fecha.toLocaleDateString('es-ES', {
                                    day: '2-digit', 
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </Text>
                        </Pressable>
                        
                        <DatePicker
                            modal
                            open={open}
                            date={fecha}
                            locale='es'
                            mode='date'
                            // onDateChange={ (date) => setFecha(date)}
                            // textColor="#000000"
                            // androidVariant="iosClone"
                            // style={{backgroundColor: 'white'}}
                            title={'Seleccionar Fecha'}
                            confirmText='Confirmar'
                            cancelText='Cancelar'
                            onConfirm={(date) => {
                                setOpen(false)
                                setFecha(date)
                            }}
                            onCancel={() => {
                                setOpen(false)
                            }}
                        />
                    </View>

                    {/* Campo Síntomas */}
                    <View style={styles.campo}>
                        <Text style={styles.label}>Síntomas Paciente</Text>
                        <TextInput
                            style={[styles.input, styles.sintomasInput]}
                            placeholder='Síntomas Paciente'
                            placeholderTextColor={'#666'}
                            value={ sintomas }
                            onChangeText={ setSintomas }
                            multiline={true}
                            numberOfLines={4}
                        />
                    </View>

                    {/* Boton Agregar Paciente */}
                    <Pressable
                        style={styles.btnNuevaCita}
                        onPress={ handleCita }
                    >
                        <Text style={styles.btnNuevaCitaTexto}>{pacienteObj.id ? 'Editar' : 'Agregar'} Paciente</Text>
                    </Pressable>
                </ScrollView>
            </SafeAreaView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    contenido: {
        backgroundColor: '#6D28D9',
        flex: 1,
    },
    titulo: {
        fontSize: 30,
        fontWeight: '600',
        textAlign: 'center',
        marginTop: 30,
        color: '#FFF',
    },
    tituloBold: {
        fontWeight: '900',
    },
    btnCandelar: {
        marginVertical: 20,
        backgroundColor: '#5827A4',
        marginHorizontal: 30,
        padding: 15,
        borderRadius: 10,
    },
    btnCandelarTexto: {
        color: '#FFF',
        textAlign: 'center',
        fontWeight: '900',
        fontSize: 16,
        textTransform: 'uppercase',
    },
    campo: {
        marginTop: 10,
        marginHorizontal: 30,
    },
    label: {
        color: '#FFF',
        marginBottom: 10,
        marginTop: 15,
        fontSize: 20,
        fontWeight: '600',
    },
    input: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 10,
    },
    sintomasInput: {
        height: 100,
    },
    fechaContenedor: {
        backgroundColor: '#FFF',
        borderRadius: 10,

    },
    btnNuevaCita: {
        marginVertical: 50,
        backgroundColor: '#F59E0B',
        paddingVertical: 15,
        marginHorizontal: 30,
        borderRadius: 10,
    },
    btnNuevaCitaTexto: {
        textAlign: 'center',
        color: '#5817A4',
        textTransform: 'uppercase',
        fontWeight: '900',
        fontSize: 16,
    },
})

export default Formulario;
