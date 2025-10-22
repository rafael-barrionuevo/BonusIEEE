function filtrarPorLetra(array, letra) {
  const filtrados = array.filter(pessoa => pessoa.nome[0] === letra);

  const nomes = filtrados.map(pessoa => pessoa.nome);

  const mediaIdades = filtrados.reduce((soma, pessoa) => soma + pessoa.idade, 0) / filtrados.length;

  console.log(nomes);
  console.log("Média:", mediaIdades);
}

const pessoas = [
  { nome: "Breno", idade: 22 },
  { nome: "Marcus", idade: 21 },
  { nome: "Bruna", idade: 24 },
  { nome: "Marcus", idade: 21 },
  { nome: "Marcus", idade: 21 },
  { nome: "Marcus", idade: 21 }
];

filtrarPorLetra(pessoas, "B");
