class MySinglenton{

  private static instancia: MySinglenton;
  private data:string ;


  private constructor(){
    this.data = 'Initial data';

  }

  public static getInstance(): MySinglenton {
    if(!MySinglenton.instancia){
      MySinglenton.instancia = new MySinglenton();
    }

    return MySinglenton.instancia
  }


  public setData( newData : string ): void {
    this.data = newData
  }

  public getData(): string {
    return this.data
  }


}

