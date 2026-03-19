class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("fondo","Fondo.png");
    this.load.image("bird","Mike1.png");
    this.load.image("bird2","Mike2.png");
    this.load.image("bird3","Mike3.png");
    this.load.image("bird4","Mike4.png");
    this.load.image("bird5","Mike5.png");
    this.load.image("pipe","Pipe.png");
}

create(){

// ACTIVIDAD:

// Cambiar estas posiciones fijas para que se adapten al tamaño del celular

// usando this.scale.width y this.scale.height

this.add.image(this.scale.width / 2,this.scale.height / 2 ,"fondo")
.setDisplaySize(this.scale.width,this.scale.height);

this.add.text(50,200," El Mike Volador",{
    fontSize:"30px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#107277",
        strokeThickness: 6,
    backgroundColor: "rgba(21, 218, 57, 0.5)"
});
    let boton = this.add.text(
        this.scale.width / 2,
        this.scale.height / 2 + 80,
        "Iniciale",
            {
                fontSize: "32px",
                color: "#e6eb45",
                backgroundColor: "#2b1984a6",
                stroke: "#ff5e23",
                fontStyle: "bold",
                strokeThickness: 3,
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive();
        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });
    }
}