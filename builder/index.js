

class PizzaBuilder{
  constructor(){
    this.tipo= '';
    this.tamano = '';
    this.ingredientes = [];
  }

  setTipo( tipo ){
    this.tipo = tipo;
    return this;
  }

  setTamano( tamano ){
    this.tamano = tamano;
    return this;
  }

  agregarIngredientes( ingredientes ){
    this.ingredientes.push( ingredientes )
    return this;
  }


  build( ){
    return new Pizza( this.tipo, this.tamano, this.ingredientes )
  }



}



class Pizza {
  constructor( tipo, tamano, ingredientes ){
    this.tipo = tipo;
    this.tamano = tamano;
    this.ingredientes = ingredientes
  }


  mostrar(){
    console.log(`Pizza ${ this.tipo } - Tamano ${ this.tamano}`);
    
    this.ingredientes.forEach( element => {
      console.log(`- ${element }`);
      
    });
  }
}



const pizzaHawaiana = PizzaBuilder()
      .setTipo('Hawa')
      .Tamano('Grande')
      .agregarIngredientes('Pina')
      .agregarIngredientes('Jamon')
      .build()


pizzaHawaiana.mostrar()





class ReportBuilder{

  constructor(){
    this.encabezado = ''
    this.contenido = ''
    this.piePagina = ''
  }


  setEncabezado( encabezado ){
    this.encabezado = encabezado
    return this
  }

  setContenido( contenido ){
    this.contenido = contenido
    return this;
  }


  setPiePagina( piePagina ){
    this.piePagina = piePagina;
    return this;
  }

  build(){
    return new Reporte( this.encabezado, this.contenido, this.piePagina)
  }


}



class Report {

  constructor ( encabezado, contenido, piePagina ){
    this.encabezado = encabezado;
    this.piePagina = piePagina;
    this.contenido = contenido;
  }



  generatePDF(){
    console.log('Generando Reporte en formato PDF');
    console.log('Reporte en PDF generado correctamente');
  }

  generateHTML(){
    console.log('Generdo reporte en formato HTML ');
    console.log('Generando HML Reporte correctamente');
    
  }


}


const reporteBuilder = new ReporteBuilder()
  .setEncabezado('Encabezado del reporte ')
  .setContenido('Contenido del reporte')
  .setPiePagina('Pie Pagina')
  .build()

reporteBuilder.generateHTML()
reporteBuilder.generatePDF()