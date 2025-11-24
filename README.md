# Desafio Gás App

## 📱 Descrição
Aplicativo React Native que calcula qual é a melhor opção de combustível entre álcool e gasolina, comparando os preços por litro.

## 🎯 Funcionalidades
- ✅ Entrada de preço do álcool por litro
- ✅ Entrada de preço da gasolina por litro
- ✅ Cálculo automático da melhor opção
- ✅ Exibição dos resultados em modal
- ✅ Teclado auto-oculta ao clicar fora do input
- ✅ Interface responsiva com KeyboardAvoidingView

## 🛠️ Tecnologias Utilizadas
- **React Native**
- **Expo**
- **StyleSheet** para estilização

## 📋 Pré-requisitos
- Node.js instalado
- Expo CLI instalado (`npm install -g expo-cli`)
- Emulador Android ou iOS, ou Expo Go no celular

## 🚀 Como Executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar o app
```bash
npm start
```

### 3. Executar no emulador ou dispositivo
```bash
npm run android    # Para Android
npm run ios        # Para iOS
npm run web        # Para Web
```

## 📁 Estrutura do Projeto
```
DesafioGasapp/
├── App.js                    # Componente principal
├── components/
│   └── Tela2/
│       └── index.js         # Modal de resultados
├── src/
│   ├── logo.png             # Logo da aplicação
│   └── gas.png              # Imagem do modal
├── package.json             # Dependências do projeto
└── README.md               # Este arquivo
```

## 🔧 Como Funciona
1. O usuário insere o preço do álcool por litro
2. O usuário insere o preço da gasolina por litro
3. Ao clicar em "Calcular", o app:
   - Valida se ambos os campos estão preenchidos
   - Calcula a proporção entre os preços
   - Se a proporção for menor que 0.7, recomenda álcool
   - Caso contrário, recomenda gasolina
4. O resultado é exibido em um modal com os preços utilizados
5. O usuário pode clicar em "Calcular Novamente" para fazer novo cálculo

## 🎨 Design
- Tema escuro (#333)
- Cores destacadas: Verde (#1bcb00) para recomendação e Vermelho (#c21a0e) para ação
- Interface intuitiva e responsiva

## 📝 Licença
Este projeto é parte de um desafio educacional.

## 👨‍💻 Autor
Desenvolvido como exercício de React Native.
