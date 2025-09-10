class Animal {
  constructor(nome, especie, brinquedosPreferidos){
    this.nome = nome;
    this.especie = especie;
    this.brinquedosPreferidos = brinquedosPreferidos;
  }
}

class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    
    // Inicialização:
    const animais = [
      new Animal("Rex", "cão", ["RATO", "BOLA"]),
      new Animal("Mimi", "gato", ["BOLA", "LASER"]),
      new Animal("Fofo", "gato", ["BOLA", "RATO", "LASER"]),
      new Animal("Zero","gato",["RATO","BOLA"]),
      new Animal("Bola","cão",["CAIXA", "NOVELO"]),
      new Animal("Bebe","cão",["LASER", "RATO", "BOLA"]),
      new Animal("Loco", "jabuti", ["SKATE", "RATO"])
    ];
    
    const listaPessoa1 = brinquedosPessoa1.split(",").map(x => x.trim());
    const listaPessoa2 = brinquedosPessoa2.split(",").map(x => x.trim());
    const listaAnimais = ordemAnimais.split(",").map(x => x.trim());

    // Validação:
    //   └> Brinquedos:
    //        {Aqui eu escolhi não aplicar integralmente a regra 6 (de entradas e saídas), 
    //         pois se eu invalidar brinquedos repetidos, a pessoa não poderá adotar mais
    //         que um gato, pois todas as combinações de adoção de dois gatos têm ao menos 
    //         um brinquedo em comum.}
    const brinquedosValidos = new Set(animais.flatMap(a => a.brinquedosPreferidos))
    function temDuplicados(lista){
      return new Set(lista).size !== lista.length;
    }
    if(
      !listaPessoa1.every(b => brinquedosValidos.has(b)) ||
      !listaPessoa2.every(b => brinquedosValidos.has(b))
    ) return { erro: "Brinquedo inválido" }

    //   └> Nomes:
    const nomesValidos = new Set(animais.map(a => a.nome));
    if (temDuplicados(listaAnimais) || !listaAnimais.every(n => nomesValidos.has(n)))
      return { erro: "Animal inválido" }

    // Funções de verificação de requisitos:
    function contemEmOrdem(preferencia, brinquedosPessoa) {
      let index = 0;
      for (let brinquedo of brinquedosPessoa) {
        if (brinquedo === preferencia[index]) {
          index++;
          if (index === preferencia.length) {
            return true;
          }
        }
      }
      return false;
    }
    function contemSemOrdem(preferencia, brinquedosPessoa){
      return preferencia.every(b => brinquedosPessoa.includes(b));
    }
    function atendeRequisitos(animal, brinquedosPessoa, adotados){
      if(adotados.length >= 3) return { pode: false };

      if(animal.nome === "Loco"){
        const pode = contemSemOrdem(animal.brinquedosPreferidos, brinquedosPessoa);
        return { pode, brinquedosRestantes: pode ? [...brinquedosPessoa] : null };
      }

      if(!contemEmOrdem(animal.brinquedosPreferidos, brinquedosPessoa)){
        return { pode: false };
      }

      if(animal.especie === "gato"){
        const copia = [...brinquedosPessoa];
        for(const pref of animal.brinquedosPreferidos){
          const idx = copia.indexOf(pref);
          if(idx === -1) return { pode: false };
          copia.splice(idx, 1);
        }
        return { pode: true, brinquedosRestantes: copia };
      }

      return { pode: true, brinquedosRestantes: [...brinquedosPessoa] };

    }

    // Algoritmo:
    //    └> Inicialização:
    const resultados = [];
    let brinquedos1 = [...listaPessoa1];
    let brinquedos2 = [...listaPessoa2];
    let adotados1 = [];
    let adotados2 = [];

    //    └> Processamento
    for (let nomeAnimal of listaAnimais){
      const animal = animais.find(a => a.nome === nomeAnimal);

      const res1 = atendeRequisitos(animal, brinquedos1, adotados1);
      const res2 = atendeRequisitos(animal, brinquedos2, adotados2);

      const p1Pode = res1.pode;
      const p2Pode = res2.pode;

      let destino;
      if(p1Pode && !p2Pode){
        destino = "pessoa 1";
        adotados1.push(animal);
        brinquedos1 = res1.brinquedosRestantes;
      } else if (!p1Pode && p2Pode){
        destino = "pessoa 2";
        adotados2.push(animal)
        brinquedos2 = res2.brinquedosRestantes;
      } else{
        destino = "abrigo";
      }

      resultados.push(`${animal.nome} - ${destino}`);
    }

    resultados.sort();
    return { lista: resultados };
  }
  
}

export { AbrigoAnimais as AbrigoAnimais };
