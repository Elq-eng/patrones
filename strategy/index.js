


class Context {

  constructor( strategy ){
    this.strategy = strategy
  }


  // Metodo para establecer la estrategia en tiempo de ejecucion 
  setStrategy( strategy ){
    this.strategy = strategy
  }

  // metodo para ultilizar la estrategia actual para realizar una operacion 
  executeStrategy(){
    return this.strategy.execute()
  }



}



class Strategy {
  execute(){
    throw new Error('Metodo execute debe ser implementado por una estrategia completa ')
  }
}


class ConcreteStrategy1 {
  execute(){
    return 'Ejecutando la estrategia concreta 1'
  }
}


class ConcreteStrategy2 {
  execute(){
    return 'Ejecutando la estrategia concreta 2'
  }
}



class ConcreteStrategy3  {
  execute(){
    return 'Ejecutando la estrategia concreta 3'
  }
}




const context = new Context ( new ConcreteStrategy1() )

//  Ejecucion inicial 
console.log( context.executeStrategy() )

//  Cambio de estrategia en tiempo de ejecucion 

context.setStrategy( new ConcreteStrategy2())
console.log(context.executeStrategy())




class Contexto{
  constructor( estrategia ){
    this.estrategia = estrategia
  }

  realizarAccion(monto){
    this.estrategia.realizar(monto )
  }
}


class EstrategiaRegular{
  constructor(){
    this.impuesto = 0.16
  }

  realizar(monto){
    const impuesto = monto * this.impuesto
    const total = monto + impuesto
    console.log(`Venta regular - Monto`)
  }

}






const estrategiaRegular = new EstrategiaRegular();
const contexto = new Contexto( estrategiaRegular )
console.log(context.realizarAccion(1000))




