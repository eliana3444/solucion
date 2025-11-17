class Vehiculos{
    marca:string;
    modelo: string;
    precio: number;


constructor(marca:string,modelo:string,precio:number){
    this.marca=marca;
    this.modelo=modelo;
    this.precio=precio;
}

calcularIVA():number{
    const iva= 0.19;
    return this.precio*iva;
}

mostraInfo():void{
    console.log(`"Este es un" ${this.marca}, ${this.modelo},"con un presion de"${this.precio} `)

}



}


class moto extends Vehiculos{
cilindrada: number;

constructor(marca:string, modelo:string,precio:number,cilindrada:number){
    super(marca,modelo,precio,)
    this.cilindrada=cilindrada
}

mostraInfo(): void {
    console.log(`"Este es un" ${this.marca}, ${this.modelo}, "con cilindrada" ${this.cilindrada},"con un presion de"${this.precio}`)
    
}






}

// const Vehiculo= new moto("Yamaha","YZF-R3",150000, 321);
// moto.mostraInfo();