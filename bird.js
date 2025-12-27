export default class Bird{
    constructor(){
        this.position={
            x : 400,
            y : 200
        }
        this.direction={
            xDIr : 1,
            yDIr : 1
        }
        this.size={
            height : 20,
            width: 20
        }
        this.keys = {
            space : false
        }
        this.speed = 1;
        this.gravity = 0.5;
        this.velocity = 0
        this.checkDown = this.checkDown.bind(this)
        this.checkUp = this.checkUp.bind(this)
        document.addEventListener("keydown",this.checkDown)
        document.addEventListener("keyup",this.checkUp)
         this.bird = new Image();
        this.bird.src = './bird1.png'
        this.imageIndex = 0;
    }
    get left(){
        return this.position.x
    }
    get top(){
        return this.position.y
    }
    get right(){
        return this.position.x + this.size.width
    }
    get bottom(){
        return this.position.y + this.size.height
    }
    draw(ctx){
        ctx.beginPath();
        ctx.drawImage(this.bird,this.imageIndex*320,this.imageIndex*240,320,240,this.position.x,this.position.y,this.size.width,this.size.height);
       
    }
    update(){
        if(this.keys.space){
            this.position.y -=this.speed + 5;
            this.velocity = 0 
        }
        else{
            this.position.y += this.velocity
            this.velocity += this.gravity;

        }
    }

    checkDown(event){
        if(event.key == " "){
            this.keys.space = true;
            console.log("jump")
        }
    }
    checkUp(event){
        if(event.key == " "){
            this.keys.space = false;
        }
        
    }
}