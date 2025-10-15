


// definicion de la interfaz de la estrategia

interface Estrategia {
  realizar( monto: number ):void
}


// Implementaicon de la clase estrategia Regular
class EstrategiaRegularImpl implements Estrategia {
  private impuesto: number = 0.16;

  realizar( monto:number ): void {
    const impuesto = monto * this.impuesto
    const total = monto + impuesto
    console.log(`Venta regular - Monto`)
  }
}

class EstrategiaContext {
  private estrategia : Estrategia;
  constructor( estrategia: Estrategia ){
    this.estrategia = estrategia;
  }

  realizarAccion( monto: number ): void {
    this.estrategia.realizar(monto)
  }
}

// Creacion de instancia de contexto 
const estrategiaRegular: Estrategia = new EstrategiaRegularImpl();
const estrategiaContext: EstrategiaContext = new EstrategiaContext(estrategiaRegular);
estrategiaContext.realizarAccion(100)
