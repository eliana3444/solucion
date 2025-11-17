class Animalitos{
    especie: string;
    tamaño: string;
    color: string;
    dieta: string;

    constructor(especie:string, tamaño:string, color:string, dieta:string){
        this.especie="especie";
        this.tamaño="tamaño";
        this.color="color";
        this.dieta="dieta";
}

EmiteSonido(){
    console.log("EL ANIMAL EMITE UN SONIDO");}

}
const gato=new Animalitos("gato","mediano","naranja","carnivoro");
gato.EmiteSonido();