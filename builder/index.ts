
interface ReportBuilder {
  setHeader( header:string ): void;
  setContent( content: string ): void;
  setFooter( footer:string) : void;
  build(): CustomReport;
}




class CustomReport {
  constructor( 
    private header:string,
    private content:string,
    private foorter:string){}


  generatePDF(): void {
    console.log('Genereting PDF report....');
  }

  generateHTML(): void {
    console.log('Genereting HTML report....');
  }
}



class ConcreteReportBuilder implements ReportBuilder {
    private header:string = ''
    private foorter:string = ''
    private content:string = '' 

    setHeader( header:string ):void {
      this.header = header
    }
    setContent(content: string): void {
      this.content = content
    }

    setFooter(footer: string): void {
      this.foorter = footer
    }


    build(): CustomReport {
      return new CustomReport( this.header, this.content, this.foorter)
    }


}




const reportBuilder : ReportBuilder = new ConcreteReportBuilder()
reportBuilder.setHeader('Report Header')
reportBuilder.setContent('Report content')
reportBuilder.setFooter( 'foooter ')
reportBuilder.build()