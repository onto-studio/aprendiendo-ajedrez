// Final 59: El rey cortado por una columna. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f59",
  "numero": 59,
  "titulo": "El rey cortado por una columna",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El rey cortado por una columna",
      "texto": "Cuando tu rey está cortado, la torre atacando el peón puede salvarte.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "3r4/8/2k5/2p5/8/4K3/8/7R w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su torre le cierra el paso a tu rey por la columna d.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:d1-d8",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Tu torre ataca el peón desde el otro lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h1",
                "c1"
              ]
            },
            {
              "flecha": [
                "c1",
                "c5"
              ]
            }
          ]
        },
        {
          "di": "Atacas y das jaques: su rey no puede avanzar tranquilo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h1",
                "c1"
              ]
            },
            {
              "mover": [
                "c6",
                "b5"
              ]
            },
            {
              "mover": [
                "c1",
                "b1"
              ]
            },
            {
              "flecha": [
                "b1",
                "b5"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: jaques y vuelta: no dejes que el rival se organice.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h1",
                "c1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f59-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "3r4/8/8/1kp5/8/4K3/8/2R5 w - - 2 2",
        "objetivo": "llega",
        "pieza": "c1",
        "destino": "b1",
        "solucion": [
          "c1b1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a b1 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Jaques y vuelta: no dejes que el rival se organice.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f59-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "3r4/8/8/2p5/2k5/4K3/8/1R6 w - - 4 3",
        "objetivo": "llega",
        "pieza": "b1",
        "destino": "c1",
        "solucion": [
          "b1c1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a c1 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Jaques y vuelta: no dejes que el rival se organice.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f59-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "3r4/8/8/2p5/1k6/4K3/8/2R5 w - - 6 4",
        "objetivo": "llega",
        "pieza": "c1",
        "destino": "b1",
        "solucion": [
          "c1b1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a b1 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Jaques y vuelta: no dejes que el rival se organice.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f59-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "3r4/8/2k5/2p5/8/4K3/8/7R w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rc1 Kb5",
          "di": "Tu torre va a c1. El rey rival va a b5.",
          "hacer": [
            {
              "flecha": [
                "h1",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Rb1+ Kc4",
          "di": "Tu torre va a b1 y da jaque. Es la única que salva. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "b1"
              ]
            }
          ]
        },
        {
          "san": "Rc1+ Kb4",
          "di": "Tu torre va a c1 y da jaque. Es la única que salva. El rey rival va a b4.",
          "hacer": [
            {
              "flecha": [
                "b1",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Rb1+ Ka3",
          "di": "Tu torre va a b1 y da jaque. Es la única que salva. El rey rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "b1"
              ]
            }
          ]
        },
        {
          "san": "Rc1 Rd5",
          "di": "Tu torre va a c1. Es la única que salva. La torre rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "b1",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Ke4 Rd4+",
          "di": "Tu rey va a e4. Es la única que salva. La torre rival va a d4 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e3",
                "e4"
              ]
            }
          ]
        },
        {
          "san": "Ke3 Kb4",
          "di": "Tu rey va a e3. Es la única que salva. El rey rival va a b4.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "e3"
              ]
            }
          ]
        },
        {
          "san": "Rb1+ Ka5",
          "di": "Tu torre va a b1 y da jaque. Es la única que salva. El rey rival va a a5.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "b1"
              ]
            }
          ]
        },
        {
          "san": "Rc1 Kb5",
          "di": "Tu torre va a c1. El rey rival va a b5.",
          "hacer": [
            {
              "flecha": [
                "b1",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Rb1+ Rb4",
          "di": "Tu torre va a b1 y da jaque. La torre rival va a b4. Jaques y vuelta: no dejes que el rival se organice.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "b1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f59-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "3r4/8/2k5/2p5/8/4K3/8/7R w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
