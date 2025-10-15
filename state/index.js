

class ReproductorMusica {
  constructor(){
    this.estado = new EstadoDetenido();
  }

  cambiarEstado( estado ){
    this.estado = estado;
  }

  reproducir(){
    this.estado.reproducir()
  }

  pausar(){
    this.estado.pausar()
  }

  detener(){
    this.estado.detener
  }


}


class EstadoReproducir {
  reproducir(){
    throw new Error('Este metodo debe ser impleementado por las clases hijas')
  }

  pausar(){
    throw new Error('Este metodo debe ser impleementado por las clases hijas')

  }

  detener(){
    throw new Error('Este metodo debe ser impleementado por las clases hijas')
  }

}


class EstadoReproduccion extends EstadoReproducir{
  reproducir(){
    console.log('El reproductor ya esta en estado de reproduccion')
  }

  pause(){
    console.log('El reproductor ya esta en estado en pausa ');
    ReproductorMusica.cambiarEstado( new EstadoPausa())
  }

  detendido(){
    console.log('El reproductor ya esta en estado detenido ');
    ReproductorMusica.cambiarEstado( new EstadoDetenido())  
  }
}


class EstadoPausa extends EstadoReproducir {
  reproducor(){
    console.log('Reanudando la reprpduccion');
    ReproductorMusica.cambiarEstado( new EstadoReproduccion())
  }
  pause(){
    console.log('El reproductor ya esta en estado en pausa ');
  }

  detendido(){
    console.log('El reproductor ya esta en estado detenido ');
    ReproductorMusica.cambiarEstado( new EstadoDetenido())  
  }
}

class EstadoDetenido extends EstadoReproducir {
  reproducor(){
    console.log('Iniciando la reproduccion');
    ReproductorMusica.cambiarEstado( new EstadoReproduccion())
  }
  pause(){
    console.log('El reproductor ya esta detenido ');
  }

  detendido(){
    console.log('El reproductor ya esta en estado detenido ');
  }
}




const reproductorMusica = new ReproductorMusica()

reproductorMusica.reproducir()
reproductorMusica.pausar()
reproductorMusica.detener()