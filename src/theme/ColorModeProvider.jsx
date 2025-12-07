import { ChakraProvider, ColorModeScript } from "@chakra-ui/react";
import theme from "./theme.js";

export function ColorModeProvider({ children }) {
  return (
    <>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      <ChakraProvider theme={theme}>{children}</ChakraProvider>
    </>
  );
}
