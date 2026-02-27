import { useState, useEffect } from "react";

/**
 * Hook customizado para debounce de valores
 * Útil para evitar muitas renderizações ao digitar no input
 * @param {*} value - Valor a ser debounceado
 * @param {number} delay - Delay em milissegundos (padrão: 500ms)
 * @returns {*} - Valor debounceado
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Cria um timeout que dispara após o delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Limpa o timeout anterior se o valor mudar antes do delay terminar
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
