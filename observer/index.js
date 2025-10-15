


class WeatherData {
  constructor(){
    this.temperatura = 0;
    this.observadores = []
  }


  agregarObservador( observador ){
    this.observadores.push( observador )
  }

  eliminarObservador( observador ){
    const index = this.observadores.indexOf( observador )
    if( index !== -1 ){
      this.observadores.splice( index, 1 )
    }
  }

  notificarObservadores(){
    this.observadores.forEach( (observador, index )=> {
      observador.actualizar( this.temperatura )
    })
  }

  cambiarTemperatur( nuevaTemperatura ){
    this.temperatura = nuevaTemperatura
    this.notificarObservadores();
  }

}


class Display {
  constructor( ciudad ){
    this.ciudad = ciudad 
  }

  actualizar( temperatura ){
    console.log( `La temperatura actual es ${ this.ciudad} es ${temperatura}`)
  }
}



const weatherData = new WeatherData()

const display1 = new Display( 'Ciudad A' );
const display2 = new Display( 'Ciudad B' );


weatherData.agregarObservador( display1 )
weatherData.agregarObservador( display2 )


weatherData.cambiarTemperatur(23)


// dfinimos clase sujeto (Canales)
class  CanalChat{
  constructor (){
    this.usuarios = [];
    this.mensajes = [];
  }


  agregarUsuario (usuario){
    this.usuarios.push( usuario )
  }

  eliminarUsuario( usuario ){
    const index = this.usuarios.indexOf( usuario )
    if( index !== -1){
      this.usuarios.splice( index,1)

    }
  }


  enviarMensaje( mensaje, remitente){
    this.mensajes.push({ mensaje, remitente});
    this.notificarUsuarios( mensaje, remitente )
  }


  notificarUsuarios( mensaje, remitente ){
    this.usuarios.forEach( (usuario) => {
      if( usuario !== remitente ){
        usuario.recibirMensaje(mensaje, remitente)
      }
    })
  }

}




class Usuario {
  constructor (nombre){
    this.nombre = nombre
  }

  recibirMensaje( mensaje, remitente ){
    console.log(`${this.nombre} recibiio un mensaje de ${remitente } : ${ mensaje }`);
  }


  enviarMensaje( mensaje, canal ){
    canal.enviarMensaje(mensaje, this )
  }
}

// creamos una instancia del canalchat
const canalChat = new CanalChat()

// cramos una instancia de los usuarios 

const usuario1 = new Usuario('juan')
const usuario2 = new Usuario('Maria')
const usuario3 = new Usuario('Pedro')

//  agregamos usuarios al canal

canalChat.agregarUsuario( usuario1 )
canalChat.agregarUsuario( usuario2 )
canalChat.agregarUsuario( usuario3 )



usuario1.enviarMensaje('Mensaje todos', canalChat)