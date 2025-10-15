
class Product{
  constructor( nombre, precio){
    this.nombre = nombre;
    this.preco = precio;
  }

  mostrarInfo(){
    console.log(`Product ${ nombre }, precio ${ precio }`)
  }

}


//  Definimos una fabrica para crear productos
class FabricaProdcuts{
  crearProduct(nombre, precio){
    throw new Error('Este mtodo debe ser implementado por las clases hijas')
  }
}

// definimos una clase concreta de la fabrica ( fabricaSimple )
class FabricaSimple extends FabricaProdcuts{
  crearProduct( nombre, precio){
    return new Product( nombre, precio  )
  }
}


//  definimos una clase concreta de la fabrica descuento

class FabricaDecuento extends FabricaProdcuts{
  crearProduct( nombre, precio){
    const precioConDescuento = precio - 10
    return new Product( nombre , precioConDescuento )
  }
}

const fabricaSimple = new FabricaSimple(  )

const producto1 = fabricaSimple.crearProduct('producto1', 200)

producto1.mostrarInfo()