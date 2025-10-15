


class AdapterAAC{

  constructor(aacPlayer){
    this.aacPlayer=aacPlayer
  }

  reproductorArchivoAAC( nombreArchivo){
    this.aacPlayer.playAAC(nombreArchivo)
  }



}


class ReproductorMP3{

  reproducirArchivoMP3( nombreArchivo){
     console.log('Reproduciendo archivo MP3', nombreArchivo)
  }

}


class ReproductorAAC{
  playAAc(nombreArchivo){
    console.log('Reproduciendo archivo AAC: ', nombreArchivo)
  }
}

const reproductorMP3 = new ReproductorMP3();
const reproductorAAC = new ReproductorAAC();

const adaptadorAAC = new AdapterAAC( reproductorAAC );

reproductorMP3.reproducirArchivoMP3('Cancion Mp3')
adaptadorAAC.reproductorArchivoAAC('Cancion Mp3')