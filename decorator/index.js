

// Clase Base: Pastel
class Pastel{
  obtenerDescripcion(){

    return 'Pastel Basico'
  }

  obtenerCosto(){
    return 10;
  }
}



// decorador base DecoradorPaste

class DecoradorPastel extends Pastel {
  constructor( pastel ){
    super();
    this.pastel = pastel;
  }

  obtenerDescripcion(){
    return this.pastel.obtenerDescripcion()
  }

  obtenerCosto(){
    return this.pastel.obtenerCosto()
  }
}


// decorador CremaBatida

class CremaBatida extends DecoradorPastel{
  obtenerDescripcion(){
    return `${this.pastel.obtenerDescripcion() } crema batida`
  } 


  obtenerCosto(){
    return this.obtenerCosto + 3
  }
}


// decorador: chocolate 

class Chocolate extends DecoradorPastel{
  obtenerDescripcion(){
    return `${ this.pastel.obtenerDescripcion }, chocolate`;
  }


  obtenerCost(){
    return this.pastel.obtenerCosto()+ 3
  }



}


// decorador:frutas 

class Frutas extends DecoradorPastel{
  obtenerDescripcion(){
    return `${ this.pastel.obtenerDescripcion }, frutas`;
  }


  obtenerCost(){
    return this.pastel.obtenerCosto()+ 2
  }



}


// creamos un pastel basico y aplicamos decoradorados

const pastelBasico = new Pastel();

const pastelDecorado = new CremaBatida( new Chocolate( new Frutas ))


console.log(pastelDecorado.obtenerDescripcion());
console.log(pastelDecorado.obtenerCosto());