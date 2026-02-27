import { useState, useCallback } from "react";

/**
 * Hook customizado para gerenciar valores booleanos
 * @param {boolean} initialValue - Valor inicial (padrão: false)
 * @returns {object} - { value, toggle, setTrue, setFalse }
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  return { value, toggle, setTrue, setFalse };
}

export default useToggle;
