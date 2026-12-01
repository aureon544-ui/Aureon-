# Biblioteca tipográfica AUREON

`AnimatedText` ofrece primitives CSS para los 15 efectos solicitados: typewriter, mask-rise, scramble-decode, gradient-flow, word-stagger, blur-in, rotating-word, tracking-expand, wave, letter-flip, squiggle-underline, extrude, zoom-punch, strike-replace y split-halves.

La home usa los efectos de forma mesurada. Los demás quedan disponibles a través del tipo `TextEffect` y se degradan a contenido estático cuando el usuario prefiere movimiento reducido. Para un future reveal ligado al viewport, este primitive puede envolverse en una pequeña Client Component con `IntersectionObserver`, sin reescribir cada variante.
