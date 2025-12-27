export default class Obstacles{
    constructor(x,y=0){
        this.position ={
            x: x,
            y:y
        }
        this.size ={
            height: 100,
            width : 40
        }
        this.direction ={
            xDir : 1,
            yDir : 1
        }
        this.speed = 3;
        this.gravity = 0.5;
        this.pipe = new Image();
        this.pipe.src = './pipe.png'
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
        ctx.drawImage(this.pipe,0,0,480,1845,this.position.x,this.position.y,this.size.width,this.size.height);
    }
    update(){
        this.position.x -= this.speed;
    }
}