/* enum EVenhicus{
tipoVehiculo1="Carro",
tipoVehiculo2="MOTO",
tipoVehiculo3="BICICLETA",
}

class Vehiculo{
marca: string;
modelo: string;
tipo: EVenhicus;

constructor(marca:string, modelo:string, tipo:EVenhicus){
this.marca=marca;
this.modelo=modelo;
this.tipo=tipo;
}

mostrarInfo():void{
    console.log(`"Este es un ${this.tipo} marca ${this.marca} modelo${this.modelo}"`)
}

}

const MiVehiculo=new Vehiculo("Toyota","Corollla",EVenhicus.tipoVehiculo1)
MiVehiculo.mostrarInfo()
console.log
    


 */