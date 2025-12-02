import { View,Text, TouchableOpacity, StyleSheet } from 'react-native';

interface propCliente{
    id:number,
    nome:String,
    login:String,
    senha:String,
    
    onExcluir?: () => void,
    onEditar?: () => void
}

export default function Cliente({id, nome, senha, login,  onExcluir, onEditar}:propCliente) {
 return (
   <>
        <Text style={styles.texto}>Cod.: {id}</Text>
        <Text style={styles.texto}>Nome: {nome}</Text>
        <Text style={styles.texto}>Login: {login}</Text>
        <Text style={styles.texto}>Senha: {senha}</Text>
        

        <View style={styles.row}>
            <TouchableOpacity style={styles.btn}  onPress={onExcluir}>
                <Text style={styles.txtBtn}>Excluir</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btn2} onPress={onEditar}>
                <Text style={styles.txtBtn}>Editar</Text>
            </TouchableOpacity>
        </View>
   </>
  );
}

const styles = StyleSheet.create({
    texto:{
        fontSize:18,
        marginBottom:7
    },
    row:{
        flexDirection:"row",
        justifyContent:'center',
        width:'80%'
    },
    btn:{
        flex:1,
        backgroundColor:'hsla(258, 50%, 81%, 1.00)',
        padding:15,
        borderRadius:8,
        margin:10
    },
    btn2:{
        flex:1,
        backgroundColor:'#90bee4ff',
        padding:15,
        borderRadius:8,
        margin:10
    },
    txtBtn:{
        textAlign:'center',
        fontWeight:'bold'
    }
})