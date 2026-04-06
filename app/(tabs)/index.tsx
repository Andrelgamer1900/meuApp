import { Text, View } from "react-native";

interface SaudacaoProps {
  nome: string;
}

function Saudacao({ nome }: SaudacaoProps) {
  return <Text>Olá {nome}</Text>;
}
export default function App() {
  return (
    <View>
      <Saudacao nome="André" />
    </View>
  );
}
