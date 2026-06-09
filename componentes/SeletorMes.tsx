import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CORES } from '../constantes/cores';
import {
  ehMesFuturo,
  MesAno,
  mesAnterior,
  mesSeguinte,
  rotuloMes,
} from '../lib/datas';

interface Props {
  mes: MesAno;
  aoMudar: (mes: MesAno) => void;
}

export function SeletorMes({ mes, aoMudar }: Props) {
  const proximo = mesSeguinte(mes);
  const proximoBloqueado = ehMesFuturo(proximo);

  return (
    <View style={estilos.container}>
      <TouchableOpacity
        style={estilos.botao}
        onPress={() => aoMudar(mesAnterior(mes))}
        accessibilityLabel="Mês anterior"
      >
        <Ionicons name="chevron-back" size={22} color={CORES.primaria} />
      </TouchableOpacity>

      <Text style={estilos.rotulo}>{rotuloMes(mes)}</Text>

      <TouchableOpacity
        style={[estilos.botao, proximoBloqueado && estilos.botaoDesabilitado]}
        onPress={() => !proximoBloqueado && aoMudar(proximo)}
        disabled={proximoBloqueado}
        accessibilityLabel="Próximo mês"
      >
        <Ionicons
          name="chevron-forward"
          size={22}
          color={proximoBloqueado ? CORES.borda : CORES.primaria}
        />
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: CORES.superficie,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: CORES.borda,
  },
  botao: {
    padding: 6,
  },
  botaoDesabilitado: {
    opacity: 0.5,
  },
  rotulo: {
    fontSize: 17,
    fontWeight: '600',
    color: CORES.texto,
    textTransform: 'capitalize',
  },
});
