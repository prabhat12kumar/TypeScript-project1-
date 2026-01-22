abstract class TakePhoto{
    constructor(
        public cameraMode:string,
        public filter:string
    ){}

    abstract getSapia():void
    getReelTime(): number{
        return 3
    }
}

class Instagram extends TakePhoto{
    getSapia(): void {
        console.log("Method not implemented.")
    }
    constructor(
        public cameraMode:string,
        public filter:string,
        public burst: number
    ){
        super(cameraMode,filter)
    }
}

const ok = new Instagram("test","test",3)