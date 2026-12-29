// Final 52: La defensa Philidor. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f52",
  "numero": 52,
  "titulo": "La defensa Philidor",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La defensa Philidor",
      "texto": "La torre espera en la tercera fila; cuando el peón avanza, da jaques desde atrás.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/6R1/8/3kp3/8/r7/4K3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "hacer": [],
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas."
        },
        {
          "di": "La torre espera en la tercera fila; cuando el peón avanza, da jaques desde atrás.",
          "hacer": []
        },
        {
          "di": "No dejes entrar al rey rival: esa es la barrera.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "g3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f52-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "6R1/8/8/8/8/3kp3/r7/4K3 w - - 2 3",
        "objetivo": "llega",
        "pieza": "g8",
        "destino": "d8",
        "solucion": [
          "g8d8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a d8 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "No dejes entrar al rey rival: esa es la barrera.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f52-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "4R3/8/8/8/8/4pk2/r7/4K3 w - - 6 5",
        "objetivo": "llega",
        "pieza": "e8",
        "destino": "f8",
        "solucion": [
          "e8f8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a f8 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "No dejes entrar al rey rival: esa es la barrera.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f52-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/6R1/8/3kp3/8/r7/4K3 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rg3 e3",
          "di": "Tu torre va a g3. El peón rival va a e3.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Rg8 Kd3",
          "di": "Tu torre va a g8. El rey rival va a d3.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "g8"
              ]
            }
          ]
        },
        {
          "san": "Rd8+ Ke4",
          "di": "Tu torre va a d8 y da jaque. Es la única que salva. El rey rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "g8",
                "d8"
              ]
            }
          ]
        },
        {
          "san": "Re8+ Kf3",
          "di": "Tu torre va a e8 y da jaque. El rey rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "Rf8+",
          "di": "Tu torre va a f8 y da jaque. Es la única que salva. No dejes entrar al rey rival: esa es la barrera.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "f8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f52-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/6R1/8/3kp3/8/r7/4K3 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
