import { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [cnpj, setCnpj] = useState('');
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  function formatarCNPJ(texto) {
    const numeros = texto.replace(/\D/g, '').slice(0, 14);
    return numeros
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }

  async function consultar() {
    const numeros = cnpj.replace(/\D/g, '');
    if (numeros.length !== 14) {
      setErro('CNPJ deve ter 14 dígitos.');
      return;
    }

    setCarregando(true);
    setErro('');
    setDados(null);

    try {
      const res = await fetch(`https://publica.cnpj.ws/cnpj/${numeros}`);
      if (!res.ok) throw new Error('CNPJ não encontrado.');
      const json = await res.json();
      setDados(json);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Consulta CNPJ</Text>

      <TextInput
        style={styles.input}
        placeholder="00.000.000/0000-00"
        keyboardType="numeric"
        value={cnpj}
        onChangeText={(t) => setCnpj(formatarCNPJ(t))}
        maxLength={18}
      />

      <TouchableOpacity style={styles.botao} onPress={consultar}>
        <Text style={styles.botaoTexto}>Consultar</Text>
      </TouchableOpacity>

      {carregando && <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 24 }} />}

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      {dados && (
        <View style={styles.card}>
          <Linha label="Razão Social" valor={dados.razao_social} />
          <Linha label="Nome Fantasia" valor={dados.estabelecimento?.nome_fantasia} />
          <Linha label="Situação" valor={dados.estabelecimento?.situacao_cadastral} />
          <Linha label="CNAE Principal" valor={dados.estabelecimento?.atividade_principal?.descricao} />
          <Linha label="Município" valor={dados.estabelecimento?.cidade?.nome} />
          <Linha label="UF" valor={dados.estabelecimento?.estado?.sigla} />
          <Linha label="Email" valor={dados.estabelecimento?.email} />
          <Linha label="Telefone" valor={dados.estabelecimento?.ddd1 && `(${dados.estabelecimento.ddd1}) ${dados.estabelecimento.telefone1}`} />
        </View>
      )}
    </ScrollView>
  );
}

function Linha({ label, valor }) {
  if (!valor) return null;
  return (
    <View style={styles.linha}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.valor}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#f1f5f9',
    flexGrow: 1,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    letterSpacing: 1,
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  erro: {
    color: '#dc2626',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  linha: {
    marginBottom: 10,
  },
  label: {
    fontSize: 11,
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  valor: {
    fontSize: 15,
    color: '#1e293b',
    fontWeight: '500',
  },
});
