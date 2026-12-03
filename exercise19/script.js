const Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Composites = Matter.Composites,
    Common = Matter.Common,
    MouseConstraint = Matter.MouseConstraint,
    Mouse = Matter.Mouse,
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

const rows = 40,
    rowGap = 100;

// x, y, columns, rows, columnGap, rowGap, callback
const stack = Composites.stack(0, -rows * (80 + rowGap), 1, rows, 0, rowGap, function (x, y) {
    return Bodies.circle(Common.random(40, w - 40), y, 40, {
        angle: Common.random(0, Math.PI * 2),
        restitution: 0.5,
        render: {
            sprite: {
                texture: 'images/coin.png',
                xScale: 80 / 500,
                yScale: 80 / 500
            }
        }
    });
});

Composite.add(world, [
    stack,
    Bodies.rectangle(w / 2, h + 50, w, 100, { isStatic: true }),
    Bodies.rectangle(-50, h / 2, 100, h * 3, { isStatic: true }),
    Bodies.rectangle(w + 50, h / 2, 100, h * 3, { isStatic: true }),
    Bodies.rectangle(w / 2, h / 2, 500, 10, { isStatic: true, angle: Math.PI * 0.06 })
]);

const mouse = Mouse.create(render.canvas),
    mouseConstraint = MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
            render: { visible: false }
        }
    });

Composite.add(world, mouseConstraint);

render.canvas.addEventListener('click', function (event) {
    Composite.add(world, Bodies.circle(event.clientX, event.clientY, 40, {
        restitution: 0.5,
        render: {
            sprite: {
                texture: 'images/coin2.png',
                xScale: 80 / 500,
                yScale: 80 / 500
            }
        }
    }));
});