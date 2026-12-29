// Final 64: El corte aparente. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f64",
  "numero": 64,
  "titulo": "El corte aparente",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El corte aparente",
      "texto": "Un corte por la fila no basta si el que defiende tiene lado largo.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/4k3/4p1K1/5r2/8/8/4R3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tu torre está delante de su peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e1",
                "e5"
              ]
            }
          ]
        },
        {
          "di": "Hazla trabajar de lado: desde a1 puede dar jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e1",
                "a1"
              ]
            },
            {
              "flecha": [
                "a1",
                "a6"
              ]
            }
          ]
        },
        {
          "di": "Alterna a1 y d1 para jaquear o cortar a su rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e1",
                "a1"
              ]
            },
            {
              "flecha": [
                "a1",
                "d1"
              ]
            },
            {
              "flecha": [
                "d1",
                "d6"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: da jaques desde el lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e1",
                "a1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f64-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/8/4k3/4p1K1/5r2/8/8/4R3 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "e1"
          ]
        },
        "solucion": [
          "e1"
        ],
        "enunciado": "Toca la casilla donde quiere coronar el peón más avanzado.",
        "explicacion": "Esa es la casilla que hay que alcanzar o vigilar.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f64-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/4k3/4p1K1/5r2/8/8/4R3 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ra1 Rc4",
          "di": "Tu torre va a a1. La torre rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "a1"
              ]
            }
          ]
        },
        {
          "san": "Rd1 Rd4",
          "di": "Tu torre va a d1. La torre rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "a1",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "Ra1 Kd5",
          "di": "Tu torre va a a1. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "d1",
                "a1"
              ]
            }
          ]
        },
        {
          "san": "Kf5 Rf4+",
          "di": "Tu rey va a f5. La torre rival va a f4 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Kg5",
          "di": "Tu rey va a g5. Da jaques desde el lado.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "g5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f64-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/4k3/4p1K1/5r2/8/8/4R3 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
