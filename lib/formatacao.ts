const formatadorBRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

// Recebe o valor em centavos (inteiro) e devolve "R$ 1.234,56".
export function formatarBRL(centavos: number): string {
  return formatadorBRL.format(centavos / 100);
}

// Recebe o valor em centavos e devolve apenas o número "1.234,56" (sem o "R$").
export function formatarNumero(centavos: number): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(centavos / 100);
}

// Converte o texto digitado no campo (apenas dígitos contam) em centavos.
// Ex.: "1234" -> 1234 centavos (R$ 12,34).
export function textoParaCentavos(texto: string): number {
  const apenasDigitos = texto.replace(/\D/g, '');
  if (apenasDigitos === '') {
    return 0;
  }
  return parseInt(apenasDigitos, 10);
}

// Aplica a máscara monetária de exibição enquanto o usuário digita.
export function aplicarMascaraMoeda(texto: string): string {
  return formatarNumero(textoParaCentavos(texto));
}
