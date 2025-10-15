

class Ruta {
  acceder():void{
    console.log('Accediendo a la ruta');
  }
}


//  clase decoradora:

class VerifyAuth{
  private ruta: Ruta


  constructor( ruta:Ruta){

    this.ruta = ruta;
  }

  acceder():void {
    if( isAuth()){
      this.ruta.acceder()
    }else{
      console.log('No esta autenticado');
    }
  }
}


function isAuth(): boolean {
  return true
}


const rutaDecorada = new VerifyAuth( new Ruta())

rutaDecorada.acceder()
