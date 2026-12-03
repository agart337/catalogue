// ex 19 code
const Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Composites = Matter.Composites,
    Common = Matter.Common,
    MouseConstraint = Matter.MouseConstraint,
    Mouse = Matter.Mouse,
    Constraint = Matter.Constraint,
    Composite = Matter.Composite,
    Bodies = Matter.Bodies;

const w = window.innerWidth,
    h = window.innerHeight;

const engine = Engine.create(),
    world = engine.world;

const render = Render.create({
    element: document.body,
    engine: engine,
    options: {
        width: w,
        height: h,
        wireframes: false,
        pixelRatio: window.devicePixelRatio,
        background: 'white'
    }
});

Render.run(render);

const runner = Runner.create();
Runner.run(runner, engine);

// new code
const coinStyle = {
    render: {
        sprite: {
            texture: 'images/coin.png',
            xScale: 150 / 500,
            yScale: 150 / 500
        }
    }
};

const stringStyle = {
    type: 'line',
    strokeStyle: 'black',
    lineWidth: 1,
    anchors: false
};

const coinLeft = Bodies.circle(w / 2 - 160, h / 2, -75, coinStyle),
    coinMiddle = Bodies.circle(w / 2, h / 2, -75, coinStyle),
    coinRight = Bodies.circle(w / 2 + 160, h / 2, -75, coinStyle);

Composite.add(world, [
    coinLeft,
    coinMiddle,
    coinRight,
    Constraint.create({
        pointA: { x: w / 2 - 160, y: 0 }, bodyB: coinLeft,
        pointB: { x: 0, y: -75 },
        stiffness: 0.05,
        render: stringStyle
    }),
    Constraint.create({
        pointA: { x: w / 2, y: 0 }, bodyB: coinMiddle,
        pointB: { x: 0, y: -75 },
        stiffness: 0.05,
        render: stringStyle
    }),
    Constraint.create({
        pointA: { x: w / 2 + 160, y: 0 }, bodyB: coinRight,
        pointB: { x: 0, y: -75 },
        stiffness: 0.05,
        render: stringStyle
    }),
])


// ex 19 code
const mouse = Mouse.create(render.canvas),
    mouseConstraint = MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
            render: { visible: false }
        }
    });

Composite.add(world, mouseConstraint);

const sound = new Audio('sounds/bells.wav');

Matter.Events.on(engine, 'collisionStart', function (event) {
    sound.currentTime = 0;
    sound.play();
});