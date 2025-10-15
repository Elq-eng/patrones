class Singlenton {


  constructor(){
    //  aqui se tiene la logica del singlentos 

    if( Singlenton.instance ){
      return Singlenton.instance;
    }

    console.log('se ha creado una nueva instancia')

    Singlenton.instance = this;

    
  }

  static getInstance(){
      if( Singlenton.instance ){
        return Singlenton.instance
      }

      return new Singlenton();
    }

}




// creamos un objeto singlenton 

const singlentos1 = new Singlenton()


// intentamos crear otro objeto singleton
const singlentos2 = new Singlenton()


console.log( singlentos1 === singlentos2 );



// Singlento TypeScript

//  el contructor es privado
//  el metodo estatico es publico y es la que permite  laisntacia


