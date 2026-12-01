const initial = {
  "a": "0",
  "o0": "Pendiente",
  "o1": "Pendiente",
  "origin": "l0",
  "orderCrumb": "Operaciones   /   Bandeja de pedidos",
  "queue": "l0",
  "backLabel": "Volver a la bandeja",
  "draft": "",
  "menul0": true,
  "menulp": false,
  "menulc": false,
  "menuls": false,
  "n00": "Pedido en preparación en almacén.",
  "n01": "Vehículo en ruta hacia el acceso principal.",
  "n02": "Entrega confirmada en obra.",
  "n10": "Pedido en preparación en almacén.",
  "n11": "El material salió del almacén central.",
  "n12": "Entrega confirmada en obra."
};
const accounts = {"g":"gerencia","l":"logistica","a":"administracion"};
const password = "Campo2026!";
const roles = {"g":["Cristian Fabian Marin Cabrera","Gerente general","CM"],"l":["Fany Fiorela Marin Cabrera","Coordinadora logística","FM"],"a":["Melissa Cabrera Marin","Administrador","MC"]};
const rutas = {
  "login": {
    "authg0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authg0"
    },
    "authl0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authl0"
    },
    "autha0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "autha0"
    }
  },
  "authg0": {
    "authg1": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authg1"
    },
    "authg2": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authg2"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "authg1": {
    "authg3": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authg3"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "authg2": {
    "authg3": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authg3"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "authg3": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "authl0": {
    "authl1": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authl1"
    },
    "authl2": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authl2"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "authl1": {
    "authl3": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authl3"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "authl2": {
    "authl3": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "authl3"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "authl3": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "autha0": {
    "autha1": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "autha1"
    },
    "autha2": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "autha2"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "autha1": {
    "autha3": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "autha3"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "autha2": {
    "autha3": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "autha3"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "autha3": {
    "@admin": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "a1"
      },
      "fallback": "a0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "g0": {
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "g1": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g1"
    },
    "g2": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g2"
    }
  },
  "g1": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "g3work": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g3work"
    },
    "incidentWork": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "incidentWork"
    }
  },
  "g3work": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "g1": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g1"
    }
  },
  "g3ga": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "g3gs": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "g2": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "g4work": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g4work"
    }
  },
  "g4work": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "g2": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g2"
    }
  },
  "g4ga": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "g4gs": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "gi": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "incidentList": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "incidentList"
    }
  },
  "incidentWork": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "g1": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g1"
    }
  },
  "incidentList": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "l0": {
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue10"
    },
    "queue20": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue20"
    },
    "queue01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue01"
    },
    "queue02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue02"
    },
    "queue03": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue03"
    },
    "queue04": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue04"
    },
    "@o0": {
      "changes": {
        "orderCrumb": "Operaciones   /   Bandeja de pedidos",
        "origin": "l0",
        "backLabel": "Volver a la bandeja",
        "menul0": true,
        "menuls": false,
        "menulp": false,
        "menulc": false
      },
      "key": "o0",
      "cases": {
        "Pendiente": "d00",
        "En proceso": "d01",
        "En tránsito": "d02"
      },
      "fallback": "d03"
    },
    "@o1": {
      "changes": {
        "orderCrumb": "Operaciones   /   Bandeja de pedidos",
        "origin": "l0",
        "backLabel": "Volver a la bandeja",
        "menul0": true,
        "menuls": false,
        "menulp": false,
        "menulc": false
      },
      "key": "o1",
      "cases": {
        "Pendiente": "d10",
        "En proceso": "d11",
        "En tránsito": "d12"
      },
      "fallback": "d13"
    },
    "lcQueue": {
      "changes": {
        "queue": "l0"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue01": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue11"
    },
    "queue21": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue21"
    },
    "queue02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue02"
    },
    "queue03": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue03"
    },
    "queue04": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue04"
    },
    "@o0": {
      "changes": {
        "orderCrumb": "Operaciones   /   Bandeja de pedidos",
        "origin": "queue01",
        "backLabel": "Volver a la bandeja",
        "menul0": true,
        "menuls": false,
        "menulp": false,
        "menulc": false
      },
      "key": "o0",
      "cases": {
        "Pendiente": "d00",
        "En proceso": "d01",
        "En tránsito": "d02"
      },
      "fallback": "d03"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue01"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue02": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue12"
    },
    "queue22": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue22"
    },
    "queue01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue01"
    },
    "queue03": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue03"
    },
    "queue04": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue04"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue02"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue03": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue13": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue13"
    },
    "queue23": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue23"
    },
    "queue01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue01"
    },
    "queue02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue02"
    },
    "queue04": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue04"
    },
    "@o1": {
      "changes": {
        "orderCrumb": "Operaciones   /   Bandeja de pedidos",
        "origin": "queue03",
        "backLabel": "Volver a la bandeja",
        "menul0": true,
        "menuls": false,
        "menulp": false,
        "menulc": false
      },
      "key": "o1",
      "cases": {
        "Pendiente": "d10",
        "En proceso": "d11",
        "En tránsito": "d12"
      },
      "fallback": "d13"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue03"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue04": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue14": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue14"
    },
    "queue24": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue24"
    },
    "queue01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue01"
    },
    "queue02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue02"
    },
    "queue03": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue03"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue04"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue10": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue20": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue20"
    },
    "queue11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue11"
    },
    "queue12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue12"
    },
    "queue13": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue13"
    },
    "queue14": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue14"
    },
    "@o0": {
      "changes": {
        "orderCrumb": "Operaciones   /   Bandeja de pedidos",
        "origin": "queue10",
        "backLabel": "Volver a la bandeja",
        "menul0": true,
        "menuls": false,
        "menulp": false,
        "menulc": false
      },
      "key": "o0",
      "cases": {
        "Pendiente": "d00",
        "En proceso": "d01",
        "En tránsito": "d02"
      },
      "fallback": "d03"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue10"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue11": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue01"
    },
    "queue21": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue21"
    },
    "queue10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue10"
    },
    "queue12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue12"
    },
    "queue13": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue13"
    },
    "queue14": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue14"
    },
    "@o0": {
      "changes": {
        "orderCrumb": "Operaciones   /   Bandeja de pedidos",
        "origin": "queue11",
        "backLabel": "Volver a la bandeja",
        "menul0": true,
        "menuls": false,
        "menulp": false,
        "menulc": false
      },
      "key": "o0",
      "cases": {
        "Pendiente": "d00",
        "En proceso": "d01",
        "En tránsito": "d02"
      },
      "fallback": "d03"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue11"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue12": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue02"
    },
    "queue22": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue22"
    },
    "queue10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue10"
    },
    "queue11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue11"
    },
    "queue13": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue13"
    },
    "queue14": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue14"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue12"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue13": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue03": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue03"
    },
    "queue23": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue23"
    },
    "queue10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue10"
    },
    "queue11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue11"
    },
    "queue12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue12"
    },
    "queue14": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue14"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue13"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue14": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue04": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue04"
    },
    "queue24": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue24"
    },
    "queue10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue10"
    },
    "queue11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue11"
    },
    "queue12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue12"
    },
    "queue13": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue13"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue14"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue20": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue10"
    },
    "queue21": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue21"
    },
    "queue22": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue22"
    },
    "queue23": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue23"
    },
    "queue24": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue24"
    },
    "@o1": {
      "changes": {
        "orderCrumb": "Operaciones   /   Bandeja de pedidos",
        "origin": "queue20",
        "backLabel": "Volver a la bandeja",
        "menul0": true,
        "menuls": false,
        "menulp": false,
        "menulc": false
      },
      "key": "o1",
      "cases": {
        "Pendiente": "d10",
        "En proceso": "d11",
        "En tránsito": "d12"
      },
      "fallback": "d13"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue20"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue21": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue01"
    },
    "queue11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue11"
    },
    "queue20": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue20"
    },
    "queue22": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue22"
    },
    "queue23": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue23"
    },
    "queue24": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue24"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue21"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue22": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue02"
    },
    "queue12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue12"
    },
    "queue20": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue20"
    },
    "queue21": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue21"
    },
    "queue23": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue23"
    },
    "queue24": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue24"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue22"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue23": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue03": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue03"
    },
    "queue13": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue13"
    },
    "queue20": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue20"
    },
    "queue21": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue21"
    },
    "queue22": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue22"
    },
    "queue24": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue24"
    },
    "@o1": {
      "changes": {
        "orderCrumb": "Operaciones   /   Bandeja de pedidos",
        "origin": "queue23",
        "backLabel": "Volver a la bandeja",
        "menul0": true,
        "menuls": false,
        "menulp": false,
        "menulc": false
      },
      "key": "o1",
      "cases": {
        "Pendiente": "d10",
        "En proceso": "d11",
        "En tránsito": "d12"
      },
      "fallback": "d13"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue23"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "queue24": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "queue04": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue04"
    },
    "queue14": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue14"
    },
    "queue20": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue20"
    },
    "queue21": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue21"
    },
    "queue22": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue22"
    },
    "queue23": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "queue23"
    },
    "lcQueue": {
      "changes": {
        "queue": "queue24"
      },
      "key": null,
      "cases": {},
      "fallback": "lcQueue"
    }
  },
  "d00": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "c00": {
      "changes": {
        "draft": "Pedido en preparación en almacén."
      },
      "key": null,
      "cases": {},
      "fallback": "c00"
    },
    "@orderBack": {
      "changes": {},
      "key": "origin",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24",
        "lc": "lc",
        "lcQueue": "lcQueue",
        "ls": "ls",
        "lp": "lp"
      },
      "fallback": "l0"
    }
  },
  "c00": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "pick00": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick00"
    },
    "d00": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "d00"
    },
    "!o0:1": {
      "changes": {
        "o0": "En proceso",
        "n00": {
          "copy": "draft"
        }
      },
      "key": null,
      "cases": {},
      "fallback": "d01"
    }
  },
  "pick00": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:00:0": {
      "changes": {
        "draft": "Pedido en preparación en almacén."
      },
      "key": null,
      "cases": {},
      "fallback": "c00"
    },
    "note:00:1": {
      "changes": {
        "draft": "Disponibilidad del material en verificación."
      },
      "key": null,
      "cases": {},
      "fallback": "c00"
    },
    "note:00:2": {
      "changes": {
        "draft": "Cantidad corregida verificada: 70 bolsas."
      },
      "key": null,
      "cases": {},
      "fallback": "c00"
    },
    "other00": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "other00"
    },
    "c00": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "c00"
    }
  },
  "other00": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:00:custom": {
      "changes": {
        "draft": "__NOTA__"
      },
      "key": null,
      "cases": {},
      "fallback": "c00"
    },
    "pick00": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick00"
    }
  },
  "d01": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "c01": {
      "changes": {
        "draft": "Vehículo en ruta hacia el acceso principal."
      },
      "key": null,
      "cases": {},
      "fallback": "c01"
    },
    "@orderBack": {
      "changes": {},
      "key": "origin",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24",
        "lc": "lc",
        "lcQueue": "lcQueue",
        "ls": "ls",
        "lp": "lp"
      },
      "fallback": "l0"
    }
  },
  "c01": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "pick01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick01"
    },
    "d01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "d01"
    },
    "!o0:2": {
      "changes": {
        "o0": "En tránsito",
        "n01": {
          "copy": "draft"
        }
      },
      "key": null,
      "cases": {},
      "fallback": "d02"
    }
  },
  "pick01": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:01:0": {
      "changes": {
        "draft": "Vehículo en ruta hacia el acceso principal."
      },
      "key": null,
      "cases": {},
      "fallback": "c01"
    },
    "note:01:1": {
      "changes": {
        "draft": "Despacho coordinado con el residente."
      },
      "key": null,
      "cases": {},
      "fallback": "c01"
    },
    "note:01:2": {
      "changes": {
        "draft": "Material cargado para su traslado."
      },
      "key": null,
      "cases": {},
      "fallback": "c01"
    },
    "other01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "other01"
    },
    "c01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "c01"
    }
  },
  "other01": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:01:custom": {
      "changes": {
        "draft": "__NOTA__"
      },
      "key": null,
      "cases": {},
      "fallback": "c01"
    },
    "pick01": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick01"
    }
  },
  "d02": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "c02": {
      "changes": {
        "draft": "Entrega confirmada en obra."
      },
      "key": null,
      "cases": {},
      "fallback": "c02"
    },
    "@orderBack": {
      "changes": {},
      "key": "origin",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24",
        "lc": "lc",
        "lcQueue": "lcQueue",
        "ls": "ls",
        "lp": "lp"
      },
      "fallback": "l0"
    }
  },
  "c02": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "pick02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick02"
    },
    "d02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "d02"
    },
    "!o0:3": {
      "changes": {
        "o0": "Entregado",
        "n02": {
          "copy": "draft"
        }
      },
      "key": null,
      "cases": {},
      "fallback": "d03"
    }
  },
  "pick02": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:02:0": {
      "changes": {
        "draft": "Entrega confirmada en obra."
      },
      "key": null,
      "cases": {},
      "fallback": "c02"
    },
    "note:02:1": {
      "changes": {
        "draft": "Recepción verificada con el residente."
      },
      "key": null,
      "cases": {},
      "fallback": "c02"
    },
    "note:02:2": {
      "changes": {
        "draft": "Cantidad recibida verificada en obra."
      },
      "key": null,
      "cases": {},
      "fallback": "c02"
    },
    "other02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "other02"
    },
    "c02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "c02"
    }
  },
  "other02": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:02:custom": {
      "changes": {
        "draft": "__NOTA__"
      },
      "key": null,
      "cases": {},
      "fallback": "c02"
    },
    "pick02": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick02"
    }
  },
  "d03": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "@orderBack": {
      "changes": {},
      "key": "origin",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24",
        "lc": "lc",
        "lcQueue": "lcQueue",
        "ls": "ls",
        "lp": "lp"
      },
      "fallback": "l0"
    }
  },
  "d10": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "c10": {
      "changes": {
        "draft": "Pedido en preparación en almacén."
      },
      "key": null,
      "cases": {},
      "fallback": "c10"
    },
    "@orderBack": {
      "changes": {},
      "key": "origin",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24",
        "lc": "lc",
        "lcQueue": "lcQueue",
        "ls": "ls",
        "lp": "lp"
      },
      "fallback": "l0"
    }
  },
  "c10": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "pick10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick10"
    },
    "d10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "d10"
    },
    "!o1:1": {
      "changes": {
        "o1": "En proceso",
        "n10": {
          "copy": "draft"
        }
      },
      "key": null,
      "cases": {},
      "fallback": "d11"
    }
  },
  "pick10": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:10:0": {
      "changes": {
        "draft": "Pedido en preparación en almacén."
      },
      "key": null,
      "cases": {},
      "fallback": "c10"
    },
    "note:10:1": {
      "changes": {
        "draft": "Disponibilidad del material en verificación."
      },
      "key": null,
      "cases": {},
      "fallback": "c10"
    },
    "note:10:2": {
      "changes": {
        "draft": "Cantidad verificada: 12 galones."
      },
      "key": null,
      "cases": {},
      "fallback": "c10"
    },
    "other10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "other10"
    },
    "c10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "c10"
    }
  },
  "other10": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:10:custom": {
      "changes": {
        "draft": "__NOTA__"
      },
      "key": null,
      "cases": {},
      "fallback": "c10"
    },
    "pick10": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick10"
    }
  },
  "d11": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "c11": {
      "changes": {
        "draft": "El material salió del almacén central."
      },
      "key": null,
      "cases": {},
      "fallback": "c11"
    },
    "@orderBack": {
      "changes": {},
      "key": "origin",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24",
        "lc": "lc",
        "lcQueue": "lcQueue",
        "ls": "ls",
        "lp": "lp"
      },
      "fallback": "l0"
    }
  },
  "c11": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "pick11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick11"
    },
    "d11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "d11"
    },
    "!o1:2": {
      "changes": {
        "o1": "En tránsito",
        "n11": {
          "copy": "draft"
        }
      },
      "key": null,
      "cases": {},
      "fallback": "d12"
    }
  },
  "pick11": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:11:0": {
      "changes": {
        "draft": "El material salió del almacén central."
      },
      "key": null,
      "cases": {},
      "fallback": "c11"
    },
    "note:11:1": {
      "changes": {
        "draft": "Despacho coordinado con el residente."
      },
      "key": null,
      "cases": {},
      "fallback": "c11"
    },
    "note:11:2": {
      "changes": {
        "draft": "Material cargado para su traslado."
      },
      "key": null,
      "cases": {},
      "fallback": "c11"
    },
    "other11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "other11"
    },
    "c11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "c11"
    }
  },
  "other11": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:11:custom": {
      "changes": {
        "draft": "__NOTA__"
      },
      "key": null,
      "cases": {},
      "fallback": "c11"
    },
    "pick11": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick11"
    }
  },
  "d12": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "c12": {
      "changes": {
        "draft": "Entrega confirmada en obra."
      },
      "key": null,
      "cases": {},
      "fallback": "c12"
    },
    "@orderBack": {
      "changes": {},
      "key": "origin",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24",
        "lc": "lc",
        "lcQueue": "lcQueue",
        "ls": "ls",
        "lp": "lp"
      },
      "fallback": "l0"
    }
  },
  "c12": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "pick12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick12"
    },
    "d12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "d12"
    },
    "!o1:3": {
      "changes": {
        "o1": "Entregado",
        "n12": {
          "copy": "draft"
        }
      },
      "key": null,
      "cases": {},
      "fallback": "d13"
    }
  },
  "pick12": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:12:0": {
      "changes": {
        "draft": "Entrega confirmada en obra."
      },
      "key": null,
      "cases": {},
      "fallback": "c12"
    },
    "note:12:1": {
      "changes": {
        "draft": "Recepción verificada con el residente."
      },
      "key": null,
      "cases": {},
      "fallback": "c12"
    },
    "note:12:2": {
      "changes": {
        "draft": "Cantidad recibida verificada en obra."
      },
      "key": null,
      "cases": {},
      "fallback": "c12"
    },
    "other12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "other12"
    },
    "c12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "c12"
    }
  },
  "other12": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "note:12:custom": {
      "changes": {
        "draft": "__NOTA__"
      },
      "key": null,
      "cases": {},
      "fallback": "c12"
    },
    "pick12": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "pick12"
    }
  },
  "d13": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "@orderBack": {
      "changes": {},
      "key": "origin",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24",
        "lc": "lc",
        "lcQueue": "lcQueue",
        "ls": "ls",
        "lp": "lp"
      },
      "fallback": "l0"
    }
  },
  "a0": {
    "@resident": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "resident1"
      },
      "fallback": "resident0"
    },
    "@scope": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "scope1"
      },
      "fallback": "scope0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "ac0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ac0"
    }
  },
  "ac0": {
    "@admin": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "a1"
      },
      "fallback": "a0"
    },
    "@resident": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "resident1"
      },
      "fallback": "resident0"
    },
    "@scope": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "scope1"
      },
      "fallback": "scope0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "a0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "a0"
    },
    "!a:1": {
      "changes": {
        "a": "1"
      },
      "key": null,
      "cases": {},
      "fallback": "a1"
    }
  },
  "a1": {
    "@resident": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "resident1"
      },
      "fallback": "resident0"
    },
    "@scope": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "scope1"
      },
      "fallback": "scope0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "ac1": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ac1"
    }
  },
  "ac1": {
    "@admin": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "a1"
      },
      "fallback": "a0"
    },
    "@resident": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "resident1"
      },
      "fallback": "resident0"
    },
    "@scope": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "scope1"
      },
      "fallback": "scope0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "a1": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "a1"
    },
    "!a:0": {
      "changes": {
        "a": "0"
      },
      "key": null,
      "cases": {},
      "fallback": "a0"
    }
  },
  "ga": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gs"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "g3ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g3ga"
    },
    "g4ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g4ga"
    }
  },
  "gs": {
    "g0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g0"
    },
    "ga": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ga"
    },
    "gi": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "gi"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "g3gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g3gs"
    },
    "g4gs": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "g4gs"
    }
  },
  "ls": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "@o0": {
      "changes": {
        "orderCrumb": "Operaciones   /   Seguimiento",
        "origin": "ls",
        "backLabel": "Volver a seguimiento",
        "menul0": false,
        "menuls": true,
        "menulp": false,
        "menulc": false
      },
      "key": "o0",
      "cases": {
        "Pendiente": "d00",
        "En proceso": "d01",
        "En tránsito": "d02"
      },
      "fallback": "d03"
    },
    "@o1": {
      "changes": {
        "orderCrumb": "Operaciones   /   Seguimiento",
        "origin": "ls",
        "backLabel": "Volver a seguimiento",
        "menul0": false,
        "menuls": true,
        "menulp": false,
        "menulc": false
      },
      "key": "o1",
      "cases": {
        "Pendiente": "d10",
        "En proceso": "d11",
        "En tránsito": "d12"
      },
      "fallback": "d13"
    }
  },
  "lp": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "@o0": {
      "changes": {
        "orderCrumb": "Operaciones   /   Prioridades",
        "origin": "lp",
        "backLabel": "Volver a prioridades",
        "menul0": false,
        "menuls": false,
        "menulp": true,
        "menulc": false
      },
      "key": "o0",
      "cases": {
        "Pendiente": "d00",
        "En proceso": "d01",
        "En tránsito": "d02"
      },
      "fallback": "d03"
    },
    "@o1": {
      "changes": {
        "orderCrumb": "Operaciones   /   Prioridades",
        "origin": "lp",
        "backLabel": "Volver a prioridades",
        "menul0": false,
        "menuls": false,
        "menulp": true,
        "menulc": false
      },
      "key": "o1",
      "cases": {
        "Pendiente": "d10",
        "En proceso": "d11",
        "En tránsito": "d12"
      },
      "fallback": "d13"
    }
  },
  "lc": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "@o0": {
      "changes": {
        "orderCrumb": "Operaciones   /   Pedidos corregidos",
        "origin": "lc",
        "backLabel": "Volver a pedidos corregidos",
        "menul0": false,
        "menuls": false,
        "menulp": false,
        "menulc": true
      },
      "key": "o0",
      "cases": {
        "Pendiente": "d00",
        "En proceso": "d01",
        "En tránsito": "d02"
      },
      "fallback": "d03"
    }
  },
  "lcQueue": {
    "l0": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "l0"
    },
    "lp": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lp"
    },
    "lc": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "lc"
    },
    "ls": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "ls"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    },
    "@o0": {
      "changes": {
        "orderCrumb": "Operaciones   /   Pedidos corregidos",
        "origin": "lcQueue",
        "backLabel": "Volver a pedidos corregidos",
        "menul0": false,
        "menuls": false,
        "menulp": false,
        "menulc": true
      },
      "key": "o0",
      "cases": {
        "Pendiente": "d00",
        "En proceso": "d01",
        "En tránsito": "d02"
      },
      "fallback": "d03"
    },
    "@queue": {
      "changes": {},
      "key": "queue",
      "cases": {
        "queue01": "queue01",
        "queue02": "queue02",
        "queue03": "queue03",
        "queue04": "queue04",
        "queue10": "queue10",
        "queue11": "queue11",
        "queue12": "queue12",
        "queue13": "queue13",
        "queue14": "queue14",
        "queue20": "queue20",
        "queue21": "queue21",
        "queue22": "queue22",
        "queue23": "queue23",
        "queue24": "queue24"
      },
      "fallback": "l0"
    }
  },
  "resident0": {
    "@admin": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "a1"
      },
      "fallback": "a0"
    },
    "@scope": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "scope1"
      },
      "fallback": "scope0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "scope0": {
    "@admin": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "a1"
      },
      "fallback": "a0"
    },
    "@resident": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "resident1"
      },
      "fallback": "resident0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "resident1": {
    "@admin": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "a1"
      },
      "fallback": "a0"
    },
    "@scope": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "scope1"
      },
      "fallback": "scope0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  },
  "scope1": {
    "@admin": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "a1"
      },
      "fallback": "a0"
    },
    "@resident": {
      "changes": {},
      "key": "a",
      "cases": {
        "1": "resident1"
      },
      "fallback": "resident0"
    },
    "login": {
      "changes": {},
      "key": null,
      "cases": {},
      "fallback": "login"
    }
  }
};
