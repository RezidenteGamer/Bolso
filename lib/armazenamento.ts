import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transacao } from '../constantes/tipos';

const CHAVE = '@bolso/transactions';

export async function carregarTransacoes(): Promise<Transacao[]> {
  const bruto = await AsyncStorage.getItem(CHAVE);
  if (!bruto) {
    return [];
  }
  try {
    const dados = JSON.parse(bruto);
    return Array.isArray(dados) ? (dados as Transacao[]) : [];
  } catch {
    return [];
  }
}

export async function salvarTransacoes(transacoes: Transacao[]): Promise<void> {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(transacoes));
}
