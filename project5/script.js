var Example = Example || {};

Example.timescale = function () {
    var Engine = Matter.Engine,
        Render = Matter.Render,
        Runner = Matter.Runner,
        Body = Matter.Body,
        Events = Matter.Events,
        Composite = Matter.Composite,
        Composites = Matter.Composites,
        Common = Matter.Common,
        MouseConstraint = Matter.MouseConstraint,
        Mouse = Matter.Mouse,
        Bodies = Matter.Bodies;

    // create engine
    var engine = Engine.create(),
        world = engine.world;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // create renderer
    var render = Render.create({
        element: document.body,
        engine: engine,
        options: {
            width: width,
            height: height,
            wireframes: false,
            background: 'transparent',
            wireframesBackground: 'transparent',
            showAngleIndicator: false
        }
    });

    Render.run(render);

    // create runner
    var runner = Runner.create();
    Runner.run(runner, engine);



    // Planet images
    const planets = [
        './images/0_mercury.png',
        './images/1_venus.png',
        './images/2_earth.png',
        './images/3_mars.png',
        './images/4_jupiter.png',
        './images/5_saturn.png',
        './images/6_uranus.png',
        './images/7_neptune.png',
        './images/8_moon.png'
    ];

    // Create planet bodies
    const planetRadius = 50;

    const planetBodies = planets.map((image, index) => {

        const x = planetRadius + Math.random() * (width - planetRadius * 2);

        // Stagger the planets vertically above the viewport
        const y = -100 - (index * 100);

        return Bodies.circle(x, y, planetRadius, {
            restitution: 0.8,
            friction: 0.001,
            frictionAir: 0.01,

            render: {
                sprite: {
                    texture: image,
                    xScale: 0.03,
                    yScale: 0.03
                }
            }
        });
    });

    Composite.add(world, planetBodies);

    // Invisible viewport boundaries
    const wallThickness = 100;

    const wallOptions = {
        isStatic: true,
        render: {
            visible: false
        }
    };

    const walls = [
        // Left wall
        Bodies.rectangle(
            -wallThickness / 2,
            height / 2,
            wallThickness,
            height + wallThickness * 3,
            wallOptions
        ),

        // Right wall
        Bodies.rectangle(
            width + wallThickness / 2,
            height / 2,
            wallThickness,
            height + wallThickness * 3,
            wallOptions
        ),

        // Bottom wall
        Bodies.rectangle(
            width / 2,
            height + wallThickness / 2,
            width + wallThickness * 2,
            wallThickness,
            wallOptions
        )
    ];

    Composite.add(world, walls);

    var explosion = function (engine, delta) {
        var timeScale = (1000 / 60) / delta;
        var bodies = Composite.allBodies(engine.world);

        for (var i = 0; i < bodies.length; i++) {
            var body = bodies[i];

            if (!body.isStatic && body.position.y >= height - 100) {
                // scale force for mass and time applied
                var forceMagnitude = (0.05 * body.mass) * timeScale;

                // apply the force over a single update
                Body.applyForce(body, body.position, {
                    x: (forceMagnitude + Common.random() * forceMagnitude) * Common.choose([1, -1]),
                    y: -forceMagnitude + Common.random() * -forceMagnitude
                });
            }
        }
    };

    var timeScaleTarget = 1,
        lastTime = Common.now();

    Events.on(engine, 'afterUpdate', function (event) {
        var timeScale = (event.delta || (1000 / 60)) / 1000;

        // tween the timescale for bullet time slow-mo
        engine.timing.timeScale += (timeScaleTarget - engine.timing.timeScale) * 12 * timeScale;

        // every 2 sec (real time)
        if (Common.now() - lastTime >= 2000) {

            // flip the timescale
            if (timeScaleTarget < 1) {
                timeScaleTarget = 1;
            } else {
                timeScaleTarget = 0;
            }

            // create some random forces
            explosion(engine, event.delta);

            // update last time
            lastTime = Common.now();
        }
    });

    var bodyOptions = {
        frictionAir: 0,
        friction: 0.0001,
        restitution: 0.8
    };

    // Composite.add(world, Composites.stack(20, 100, 15, 3, 20, 40, function (x, y) {
    //     return Bodies.circle(x, y, Common.random(10, 20), bodyOptions);
    // }));

    // Composite.add(world, Composites.stack(50, 50, 8, 3, 0, 0, function (x, y) {
    //     switch (Math.round(Common.random(0, 1))) {

    //         case 0:
    //             if (Common.random() < 0.8) {
    //                 return Bodies.rectangle(x, y, Common.random(20, 50), Common.random(20, 50), bodyOptions);
    //             } else {
    //                 return Bodies.rectangle(x, y, Common.random(80, 120), Common.random(20, 30), bodyOptions);
    //             }
    //         case 1:
    //             return Bodies.polygon(x, y, Math.round(Common.random(4, 8)), Common.random(20, 50), bodyOptions);

    //     }
    // }));

    // add mouse control
    var mouse = Mouse.create(render.canvas),
        mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: {
                    visible: false
                }
            }
        });

    Composite.add(world, mouseConstraint);

    // keep the mouse in sync with rendering
    render.mouse = mouse;

    // fit the render viewport to the scene
    Render.lookAt(render, {
        min: { x: 0, y: 0 },
        max: { x: width, y: height }
    });

    // context for MatterTools.Demo
    return {
        engine: engine,
        runner: runner,
        render: render,
        canvas: render.canvas,
        stop: function () {
            Matter.Render.stop(render);
            Matter.Runner.stop(runner);
        }
    };
};

Example.timescale.title = 'Time Scaling';
Example.timescale.for = '>=0.14.2';

if (typeof module !== 'undefined') {
    module.exports = Example.timescale;
}

Example.timescale();