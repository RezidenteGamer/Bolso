import {
  addMonths,
  endOfMonth,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  subDays,
  subMonths,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

// Representa um mês selecionado de forma simples: ano + mês (0-11).
export interface MesAno {
  ano: number;
  mes: number;
}

export function mesAtual(): MesAno {
  const hoje = new Date();
  return { ano: hoje.getFullYear(), mes: hoje.getMonth() };
}

export function mesAnoParaData(mesAno: MesAno): Date {
  return new Date(mesAno.ano, mesAno.mes, 1);
}

export function dataParaMesAno(data: Date): MesAno {
  return { ano: data.getFullYear(), mes: data.getMonth() };
}

export function mesAnterior(mesAno: MesAno): MesAno {
  return dataParaMesAno(subMonths(mesAnoParaData(mesAno), 1));
}

export function mesSeguinte(mesAno: MesAno): MesAno {
  return dataParaMesAno(addMonths(mesAnoParaData(mesAno), 1));
}

// Impede navegar para meses futuros (RF09.2).
export function ehMesFuturo(mesAno: MesAno): boolean {
  const inicio = startOfMonth(mesAnoParaData(mesAno));
  const inicioAtual = startOfMonth(new Date());
  return inicio.getTime() > inicioAtual.getTime();
}

export function rotuloMes(mesAno: MesAno): string {
  return format(mesAnoParaData(mesAno), "MMMM 'de' yyyy", { locale: ptBR });
}

export function pertenceAoMes(dataISO: string, mesAno: MesAno): boolean {
  return isSameMonth(parseISO(dataISO), mesAnoParaData(mesAno));
}

// Quantidade de dias do mês (para o eixo X do gráfico de linha).
export function diasNoMes(mesAno: MesAno): number {
  return endOfMonth(mesAnoParaData(mesAno)).getDate();
}

// Cabeçalho de seção da lista: "Hoje", "Ontem" ou "05 de junho".
export function rotuloDia(dataISO: string): string {
  const data = parseISO(dataISO);
  const hoje = new Date();
  if (isSameDay(data, hoje)) {
    return 'Hoje';
  }
  if (isSameDay(data, subDays(hoje, 1))) {
    return 'Ontem';
  }
  return format(data, "dd 'de' MMMM", { locale: ptBR });
}

// Data de hoje no formato ISO curto (YYYY-MM-DD), usada como padrão no formulário.
export function hojeISO(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function formatarDataCurta(dataISO: string): string {
  return format(parseISO(dataISO), 'dd/MM/yyyy');
}

// Os últimos 6 meses (incluindo o atual), do mais antigo ao mais recente.
export function ultimosSeisMeses(mesAno: MesAno): MesAno[] {
  const meses: MesAno[] = [];
  for (let i = 5; i >= 0; i--) {
    meses.push(dataParaMesAno(subMonths(mesAnoParaData(mesAno), i)));
  }
  return meses;
}

export function rotuloMesCurto(mesAno: MesAno): string {
  return format(mesAnoParaData(mesAno), 'MMM', { locale: ptBR });
}
